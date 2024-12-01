const { db } = require("../config/firebase-config")

// ! Real world scenario: would add more functions to add and fetch products from the BE, but not neccessary in this use case.

const addOrder = async (inputData, orderId) => { // Adding order to the DB, takes in full order details.
    try {
        let data = {}
        data[orderId] = inputData
        const orderRef = db.collection('orders').doc(inputData?.userId);
        await orderRef.set(data, { merge: true });
        return "ok";
    } catch (error) {
        console.log("Error updating orders: " + error);
        return;
    }
}

const updateFavorite = async (favoritesArray, userId) => { // Updates the favorite of the user: Overwrites whatever is already there
    try {
        const favoriteRef = db.collection("favorites").doc(userId);
        let data = {}
        data["ProductIDs"] = favoritesArray
        await favoriteRef.set(data);
        return "ok";
    } catch (error) {
        console.error(`Error updating favorites of user: ${error}`)
    }
}

const fetchOrders = async (userId) => { // Fetching orders of the user and returning the data
    try {
        const orderRef = db.collection('orders').doc(userId);
        const userDoc = await orderRef.get();
        if (userDoc.exists) {
            const userData = userDoc.data();
            return JSON.stringify(userData);
        } else {
            return null;
        }
    } catch (error) {
        console.log("Error fetching orders: " + error);
    }
}

const fetchFavorites = async (userId) => { // Fetches favorites of the user and returns the productIDs
    try {
        const favoritesRef = db.collection('favorites').doc(userId);
        const docSnap = await favoritesRef.get();
        if (docSnap.exists) {
          const productIDs = docSnap.data();
          return productIDs;
        } else {
            console.log("Error: Look at fetchfavorites in dbCon");
            return;
        }
      } catch (error) {
        console.error("Error fetching favorites: " + error);
        return;
      }
}

module.exports = { addOrder, fetchOrders, fetchFavorites, updateFavorite }