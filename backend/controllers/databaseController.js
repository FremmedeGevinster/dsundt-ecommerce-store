const { db } = require("../config/firebase-config")

const addOrder = async (inputData, orderId) => { // Adding order to the DB, automatic from successfull purchase.
    try {
        let data = {}
        data[orderId] = inputData
        const orderRef = db.collection('orders').doc(inputData?.userId);
        await orderRef.set(data, { merge: true });
        return "ok";
    } catch (error) {
        console.error("Error updating orders: " + error);
        throw error;
    }
}

const updateFavorite = async (favoritesArray, userId) => { // Updates the favorite of the user: Overwrites the current array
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
            return JSON.stringify({});
        }
    } catch (error) {
        console.error("Error fetching orders: " + error);
        return null;
    }
}

const fetchFavorites = async (userId) => { // Fetches favorites of the user and returns the productIDs
    try {
        const favoritesRef = db.collection('favorites').doc(userId);
        const docSnap = await favoritesRef.get();
        if (docSnap.exists) {
            return docSnap.data(); // { ProductIDs: [...] }
        }
        return { ProductIDs: [] }; // no favorites yet: an empty list, not an error
    } catch (error) {
        console.error("Error fetching favorites: " + error);
        return null; // something went wrong: the route sends an error response
    }
}

module.exports = { addOrder, fetchOrders, fetchFavorites, updateFavorite }