require("dotenv/config")
const express = require("express")
const { createCheckoutSession } = require("../controllers/checkoutController")
const { checkAvailabilityOfOrder } = require("../middleware/checkAvailability")
const { fetchCurrentProducts } = require("../controllers/productController")
const { addOrder, fetchOrders, fetchFavorites, updateFavorite } = require("../controllers/databaseController")
const router = express.Router()
const { admin } = require("../config/firebase-config");
const verifyToken = require("../middleware/verifyToken");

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

router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {  // Catches data sent from stripe after a successfull payment and updates order to the DB
  let event = req.body;
  if (endpointSecret) { // Verifying webhook signature
    const signature = req.headers["stripe-signature"];
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        `${endpointSecret}`
      );
    } catch (error) {
      console.log(`Webhook signature verification failed`, error.message);
      return res.sendStatus(400);
    }
  }

  if (event.type === "checkout.session.completed") { // On order success add orderdata to the database
    paymentIntent = event.data.object;
    try {
      const fullSession = await stripe.checkout.sessions.retrieve(paymentIntent.id, { expand: ['line_items'] });
      console.log("Metadata: " + paymentIntent.metadata);
      const orderDetails = {
        userId: paymentIntent?.metadata?.userId,
        orderId: paymentIntent.metadata.orderId,
        email: paymentIntent?.customer_details?.email,
        name: paymentIntent?.customer_details?.name,
        address: paymentIntent?.customer_details?.address,
        totalAmount: paymentIntent.amount_total / 100,
        paymentStatus: paymentIntent.payment_status,
        status: paymentIntent.status,

        items: fullSession.line_items.data.map((item) => ({
          name: item.description,
          quantity: item.quantity,
          price: item.price.unit_amount / 100,
          sale: item?.sale?.unit_amount / 100,
        })),
      }
      await addOrder(orderDetails, paymentIntent?.metadata?.orderId); // Add the order to the firebase database
    } catch (error) {
      console.error(`Error retrieving session` + error.message);
      res.status(400).send(`Internal server error`);
    }
  }
  res.status(200).send({ message: "Order Successfully added" });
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