const { admin } = require("../config/firebase-config")

const verifyToken = async (req, res, next) => { // Verifies firebase token
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized - No token provided" });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = { uid: decoded.uid, email: decoded.email };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized - Invalid or expired token" });
  }
};

module.exports = verifyToken;