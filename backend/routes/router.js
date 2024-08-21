require("dotenv/config")
const express = require("express")
const router = express.Router()


const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)

const storeItems = new Map([
    [1, { priceInCents: 10000, name: "Test1"}],
    [2, { priceInCents: 20000, name: "Test2"}],
])

router.get('/users', (req, res) => {
    const userData = [
        {title: "Title1"},
        {title: "Title2"},
        {title: "Title3"},
    ]
    res.send(userData);
})

router.post("/create-checkout-session", async (req, res) => {
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: req.body.items.map(item => {
                const storeItem = storeItems.get(item.id)
                return {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: storeItem.name
                        },
                        unit_amount: storeItem.priceInCents
                    },
                    quantity: item.quantity, 
                }
            }),
            success_url: `${process.env.CLIENT_URL}`,
            cancel_url: `${process.env.CLIENT_URL}/cancel.html`
        })
        res.json({url: session.url})
    } catch (e) {
        res.status(500).json({error: e.message})
    }
})



module.exports = router