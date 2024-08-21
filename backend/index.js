const express = require('express');
const cors = require('cors');
const router = require('./routes/router.js');
require("dotenv/config")

const app = express();
app.use(express.json())

const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true,
    optionSuccessStatus: 200
}

app.use(cors(corsOptions));
app.use("/", router);

const port = process.env.PORT

const server = app.listen(port, () => {
    console.log("server is running on port " +  `${port}`);
})