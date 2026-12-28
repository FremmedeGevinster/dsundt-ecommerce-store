const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

const serviceAccount = require("./serviceAccount.json");

const app = initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore(app);  // same as admin.firestore() before
const auth = getAuth(app);     // same as admin.auth() before

module.exports = { db, auth };