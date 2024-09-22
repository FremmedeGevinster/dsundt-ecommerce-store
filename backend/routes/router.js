require("dotenv/config")
const express = require("express")
const { createCheckoutSession } = require("../checkoutController")
const router = express.Router()
const admin = require("../config/firebase-config");
const jwt = require("jsonwebtoken")
const verifyToken = require("../middleware/tokenVerification"); // Ensure correct import
const { JsonWebTokenError } = require("jsonwebtoken");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)

// Test code - Useless
router.get('/users', verifyToken, (req, res) => {
    const userData = [
        {title: "Title1"},
        {title: "Title2"},
        {title: "Title3"},
    ]
    res.send(userData);
})

// Handle user login
router.post("/login", async (req, res) => {

  const { token } = req.body;
  let verifiedToken;
  //  Validating user credentials:
  admin.auth().verifyIdToken(token).then((decodedToken) => {
    console.log(`Login was successfull`);
    verifiedToken = decodedToken;

    // Generate JWT using user credentials:
    console.log("ExpiresIN: " + process.env.JWT_Expiration);
    const JTWToken = jwt.sign({ id: verifiedToken }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_Expiration});
    // Set the JWT in an HTTPOnly Cookie
    res.cookie("authToken", JTWToken, {
      httpOnly: true,
      // secure: process.env.NODE_ENV === "production"
      sameSite: "Strict",
      maxAge: process.env.Cookie_Expiration
    });

    res.status(200).json({ message: "Login Successfull", user: decodedToken});
  })
  .catch((error) => {
    res.status(401).json({ message: "Invalid token", error });
    return
  });
});

router.post("/logout", (req, res) => {
  // Clear cookies when logging out
  res.clearCookie("authToken");
  res.status(200).json({ message: "Logout successful - Cookie cleared" });
});

router.post("/create-checkout-session", verifyToken, createCheckoutSession);


module.exports = router