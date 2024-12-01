const { db } = require("../config/firebase-config")

const addOrder = async (inputData, orderId) => {
    try {
        console.log("Trying to update orders the the user");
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

const fetchOrders = async (userId) => {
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

module.exports = { addOrder, fetchOrders }