const jwt = require("jsonwebtoken")
require("dotenv/config");


const verifyToken = async (req, res, next) => {
    // Fetch token from cookies
    const token = req.cookies.authToken;
    //console.log("req.cookies: " + req.cookies.authToken);

    // No token for profile -> Redirect to login with message
    if (!token) return res.status(401).json({ message: "Unauthorized - No Token Provided"});

    try {
        // Verify jwt token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Access granted for account (tokenVerification)");
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            // Specific handling for expired token
            console.error("Token verification failed: Token expired");
            return res.status(401).json({ message: "Token expired, please log in again." });
        } else {
            console.error("Token verification failed:", error.message);
            return res.status(403).json({ message: "Forbidden - Invalid Token" });
        }
    }
}

module.exports = verifyToken