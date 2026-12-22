require("dotenv/config")
const express = require("express")
const { createCheckoutSession } = require("../controllers/checkoutController")
const { checkAvailabilityOfOrder } = require("../middleware/checkAvailability")
const { fetchCurrentProducts } = require("../controllers/productController")
const { addOrder, fetchOrders, fetchFavorites, updateFavorite } = require("../controllers/databaseController")
const router = express.Router()
const { admin } = require("../config/firebase-config");
const verifyToken = require("../middleware/verifyToken");
const { reduceStock, loadProducts } = require("../controllers/productController");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)
const endpointSecret = process.env.ENDPOINT_SECRET

router.post("/create-checkout-session", verifyToken, checkAvailabilityOfOrder, createCheckoutSession); // Creating the checkoutSession, checks user and availability of items first.

router.get("/userID", (req, res) => { // Returns the idToken of the user
  // Fetch token from cookies
  const token = req.cookies.authToken;
  if (!token) return res.status(401).json({ message: "No Token (router)" });
  try {
    // Verify jwt token
    const decoded = jwt.verify(token);
    return res.status(200).send({ userID: decoded.userID });
  } catch (error) {
    console.error("Token verification failed:", error.message);
    return res.status(403).json({ message: "Forbidden - Invalid Token" });
  }
});

router.get("/products", (req, res) => { // Returns the productlist
  const products = fetchCurrentProducts();
  try {
    res.status(200).send({ productList: products });
  } catch (error) {
    console.error("Error in fetching procucts " + error);
    return res.status(400).json({ message: "Could not fetch products" });
  }
});

router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {  // Catches data sent from stripe after a successful payment and updates order to the DB
  let event;
  try { // Verifying webhook signature
    const signature = req.headers["stripe-signature"];
    event = stripe.webhooks.constructEvent(req.body, signature, endpointSecret);
  } catch (error) {
    console.log(`Webhook signature verification failed`, error.message);
    return res.sendStatus(400);
  }

  if (event.type === "checkout.session.completed") { // On order success add orderdata to the database
    const session = event.data.object;
    try {
      const fullSession = await stripe.checkout.sessions.retrieve(session.id, { expand: ['line_items'] });
      const orderDetails = {
        userId: session.metadata?.userId,
        orderId: session.metadata?.orderId,
        email: session.customer_details?.email,
        name: session.customer_details?.name,
        address: session.customer_details?.address,
        totalAmount: session.amount_total / 100,
        paymentStatus: session.payment_status,
        status: session.status,
        createdAt: new Date(session.created * 1000).toISOString(), // when the order was placed

        items: fullSession.line_items.data.map((item) => ({
          name: item.description,
          quantity: item.quantity,
          price: item.price.unit_amount / 100,
        })),
      }

      // Fetches items and their quantity from the order
      const items = JSON.parse(session.metadata?.items || "[]")
        .map((item) => ({ id: item.id, quantity: item.q }));

      if (items.length > 0) { // Reduce stock by order amount.
        await reduceStock(session.metadata.orderId, items);
        await loadProducts(); // Updates products for any new user or website refresh.
      }

      await addOrder(orderDetails, session.metadata?.orderId); // Add the order to the firebase database

    } catch (error) {
      console.error(`Webhook failed: ` + error.message);
      return res.status(500).send(`Internal server error`); // return: only one response. 500 makes Stripe retry.
    }
  }

  res.status(200).send({ message: "Webhook received" });
})

router.get("/orders", verifyToken, async (req, res) => { // Returns the orders of the current user
  try {
    const response = await fetchOrders(req.user.uid);
    if (response) {
      res.status(200).send({ data: response });
    } else {
      res.status(400).send({ message: `Server failed to fetch user orders` })
    }
  } catch (error) {
    console.error(`Error fetching orders in router: ${error}`)
    res.status(500).send({ message: `Server failed to fetch user orders` })
  }
})

router.get("/favoriteProducts", verifyToken, async (req, res) => { // Returns the favorite produtcs of the current user
  const response = await fetchFavorites(req.user.uid);
  if (response) {
    res.status(200).send({ data: response })
  } else {
    res.status(400).send({ message: `Internal server error - Failure to fetch favorites` })
  }
})

router.post("/addFavoriteProducts", verifyToken, async (req, res) => { // Updates user favorites in DB
  const response = await updateFavorite(req.body.data, req.user.uid);
  if (response) {
    res.status(200).send({ message: `Successfully updated favorite products` })
  } else {
    res.status(400).send({ message: `Internal Server Error - Failed to update favorites` })
  }
})

module.exports = router