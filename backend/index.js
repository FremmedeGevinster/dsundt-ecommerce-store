require("dotenv/config"); // load .env first, before any file that reads env variables
const express = require('express');
const cors = require('cors');
const bodyParser = require("body-parser");
const router = require('./routes/router.js');
const { loadProducts } = require('./controllers/productController.js');
const { rateLimit } = require("express-rate-limit");

const app = express();

app.set("trust proxy", 1);

app.use("/webhook", bodyParser.raw({ type: 'application/json' }));
app.use(bodyParser.json());

// Only own frontend may call this backend from a browser
app.use(cors({ origin: process.env.CLIENT_URL }));

// Limit checkout attempts: at most 3 per minute from the same IP
const checkoutLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many checkout attempts, please wait a minute and try again." },
});
app.use("/create-checkout-session", checkoutLimiter);

app.use("/", router);

const port = process.env.PORT || 4000;

const start = async () => {
    try {
        await loadProducts(); // load products from Firestore once, before accepting requests
        app.listen(port, () => {
            console.log("Server is running on port " + port);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

start();