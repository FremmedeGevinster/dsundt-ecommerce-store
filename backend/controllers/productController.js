const { db } = require("../config/firebase-config");
const { uploadProducts } = require("../data/products");

let products = []; // products loaded from Firestore, used by the server

const loadProducts = async () => { // Gets products from database
    const snapshot = await db.collection("products").get();
    products = snapshot.docs.map((doc) => doc.data()).sort((a, b) => a.id - b.id);
};

const fetchCurrentProducts = () => { // Fetches the current products loaded in from database.
    return products;
}

const checkAvailability  = (id) => { // Returns how many items are availible of a certain item (from its ID).
    try {
        const product = products.find((item) => { return item.id === id});
        return product.stock;
    } catch (error) {
        console.error("Error in checking availability. No such id: " + error);
        return 0;
    }
}

// Lowers stock for a paid order
const reduceStock = async (orderId, items) => { // items: [{ id, quantity }]
    const markerRef = db.collection("stockUpdates").doc(orderId); // remembers handled orders

    await db.runTransaction(async (transaction) => {
        // Firestore transactions must do all reads before any writes
        const marker = await transaction.get(markerRef);
        if (marker.exists) return; // this order already reduced stock

        const refs = items.map((item) => db.collection("products").doc(String(item.id)));
        const docs = await Promise.all(refs.map((ref) => transaction.get(ref)));

        docs.forEach((doc, i) => {
            if (!doc.exists) return; // product removed since checkout, skip it
            const stock = doc.data().stock ?? 0;
            transaction.update(refs[i], { stock: Math.max(0, stock - items[i].quantity) });
        });

        transaction.set(markerRef, { items, handledAt: new Date() });
    });
};

// ! Product upload to firebase (Overwrites existing, creates new).

// Turns a product into the shape stored in Firestore, keeping only what the shop uses
const convertProduct = (product) => {
    const converted = {
        id: product.id,
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        stock: product.stock ?? 0,
        images: product.images || [],
        thumbnail: product.thumbnail || product.images?.[0] || "",
    };

    if (product.sale) converted.sale = product.sale;   // sale = the actual sale price of the product

    return converted;
}

const seedProducts = async () => { // Uploads "uploadProducts" variable to the Firestore "products" collection (overwrites existing products)
    const batch = db.batch();

    uploadProducts.forEach((product) => {
        const converted = convertProduct(product);
        const ref = db.collection("products").doc(String(converted.id)); // document id = product id
        batch.set(ref, converted);
    });

    await batch.commit();
    console.log(`Uploaded ${uploadProducts.length} products to Firestore.`);
}

// Only runs when this file is started directly with "node controllers/productController.js",
if (require.main === module) {
    seedProducts()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error("Failed to upload products:", error);
            process.exit(1);
        });
}

module.exports = { fetchCurrentProducts, checkAvailability, seedProducts, loadProducts, reduceStock }