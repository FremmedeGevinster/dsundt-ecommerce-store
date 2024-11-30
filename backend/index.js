const express = require('express');
const cors = require('cors');
const router = require('./routes/router.js');
const bodyParser = require("body-parser")
const cookieParser = require("cookie-parser")
require("dotenv/config")

const app = express();
app.use((req, res, next) => {
  if (req.originalUrl === "/webhook") {
    next();
  } else {
    bodyParser.json(req, res, next)
  }
})
app.use(cookieParser())

const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true,
}

app.use(cors(corsOptions));
app.use("/", router);

app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
      res.status(401).json({ message: 'Unauthorized: Invalid or expired cookie "index.js"' });
    } else {
      next(err);
    }
  });

const port = process.env.PORT

const server = app.listen(port, () => {
    console.log("server is running on port " +  `${port}`);
})