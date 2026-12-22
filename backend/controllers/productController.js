const { db } = require("../config/firebase-config");

let products = [];

const loadProducts = async () => {
    const snapshot = await db.collection("products").get();
    products = snapshot.docs.map((doc) => doc.data()).sort((a, b) => a.id - b.id);
    console.log(`Loaded ${products.length} products from Firestore`);
};

const fetchCurrentProducts = () => { // Fetches the current products from the BE (Just hardcoded for this project)
    return products;
}

const checkAvailability  = (id) => { // Returns how many items are availible of a certain item (from its ID).
    try {
        const product = products.find((item) => { return item.id === id});
        return product.amount;
    } catch (error) {
        console.error("Error in checking availability. No such id: " + error);
        return 0;
    }
}

const changeProductAmount = (id, amount) => { // Returns a new Array of products with amount removed from productID. Takes products from original Productlist. Negative numbers adds items.
    try {
        const newProducts = products.map((item) => {
            // Finds the correct item
            if (item.id === id) {
                // Removes the amount of items availible
                item.amount -= amount;
                if (item.amount < 0) {
                    console.log(`Could not change product amount. Current amount: ${item.amount+amount}, change wanted: ${amount}`);
                    item.amount += amount;
                    return item;
                } else {
                    console.log(`Successfully changed amount of item(${id}) : [${item.amount + amount} -> ${item.amount}]`);
                    return item;
                }
            } else { 
                // Returns items not related to the product to change
                return item;
            }
        });
        // Returns the new ProductArray.
        return newProducts;
    } catch (error) {
        console.error(error);
        return;
    }
}

// ! Firestore upload

// Turns a product from products2 into the shape stored in Firestore, keeping only what the shop uses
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

const seedProducts = async () => { // Uploads products2 to the Firestore "products" collection (overwrites existing products)
    const { db } = require("../config/firebase-config");
    const batch = db.batch();

    products.forEach((product) => {
        const converted = convertProduct(product);
        const ref = db.collection("products").doc(String(converted.id)); // document id = product id
        batch.set(ref, converted);
    });

    await batch.commit();
    console.log(`Uploaded ${products.length} products to Firestore.`);
}

// Only runs when this file is started directly with "node controllers/productController.js",
// never when the server imports this file.
if (require.main === module) {
    seedProducts()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error("Failed to upload products:", error);
            process.exit(1);
        });
}

module.exports = { fetchCurrentProducts, checkAvailability, seedProducts, loadProducts }