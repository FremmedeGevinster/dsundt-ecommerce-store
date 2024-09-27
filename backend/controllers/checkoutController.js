require("dotenv").config()
const {fetchCurrentProducts} = require("../controllers/productController")

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const products = fetchCurrentProducts();

exports.createCheckoutSession = async (req, res) => {
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: req.body.items.map(item => {
                const storeItem = products.find(correctItem => correctItem.id === item.id)
                return {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: storeItem.title
                        },
                        unit_amount: storeItem.price * 100
                    },
                    quantity: item.amount, 
                }
            }),
            success_url: `${process.env.CLIENT_URL}`,
            cancel_url: `${process.env.CLIENT_URL}/cart`
        })
        res.json({url: session.url})
    } catch (e) {
        res.status(500).json({error: e.message})
    }
}