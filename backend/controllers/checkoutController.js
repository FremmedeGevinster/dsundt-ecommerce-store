require("dotenv").config()
const {fetchCurrentProducts} = require("../controllers/productController")
const {v4: uuidv4} = require("uuid");

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const products = fetchCurrentProducts();

exports.createCheckoutSession = async (req, res) => {
    try {
        const uniqueId = uuidv4();

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: req.body.items.map(item => {
                const storeItem = products.find(correctItem => correctItem.id === item.id)
                return {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: storeItem.title,
                            images: storeItem.images,
                        },
                        unit_amount: storeItem.price * 100
                    },
                    quantity: item.amount, 
                }
            }),
            success_url: `${process.env.CLIENT_URL}/orders?clear`,
            cancel_url: `${process.env.CLIENT_URL}/cart`,
            metadata: {
                userId: req.headers.authorization.split(" ")[1],
                orderId: uniqueId,
            },
            billing_address_collection: "required"
        })
        res.json({ url: session.url })
    } catch (e) {
        res.status(500).json({error: e.message})
    }
}