const express = require('express');
const cors = require('cors');
const router = require('./routes/router.js');
const bodyParser = require("body-parser");
const { loadProducts } = require('./controllers/productController.js');
require("dotenv/config")

const app = express();

app.use("/webhook", bodyParser.raw({ type: 'application/json' }));
app.use(bodyParser.json());

const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true,
}

app.use(cors(corsOptions));
app.use("/", router);

app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
      res.status(401).json({ message: 'Unauthorized: Invalid or expired authentication "index.js"' });
    } else {
      next(err);
    }
  });

const port = process.env.PORT

const start = async () => {
    try {
        await loadProducts();   // load products from Firestore once, before accepting requests
        app.listen(port, () => {
            console.log("server is running on port " + port);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

start();