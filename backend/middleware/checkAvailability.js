const { fetchCurrentProducts, loadProducts } = require("../controllers/productController");

const checkAvailabilityOfOrder = async (req, res, next) => { // Middleware to check availability of the order
    try {
        const requestItems = req.body.items;
        await loadProducts(); // Update products for correct stock amount * Does not reserve anything so possible for duplicate orders at same time.
        const currentProducts = fetchCurrentProducts(); // Gets the current products and their correct stock.

        for (const orderItem of requestItems) {
            const currentProduct = currentProducts.find((item) => String(item.id) === String(orderItem.id));
            if (currentProduct) {
                if (orderItem.amount > currentProduct.stock) { // Out of stock
                    return res.status(400).json({
                        message: `Item "${currentProduct.title}" is out of stock. Available amount: ${currentProduct.stock}, requested amount: ${orderItem.amount}`,
                        status: 'Out of Stock',
                        product: currentProduct,
                    });
                }
            } else {
                console.log(`No such item - (checkAvailability backend)`);
                return res.status(400).json({ message: "No such item found while checking availability" });
            }
        }
        next(); // All items in stock.
    } catch (error) {
        console.error("Availability check failed:", error);
        res.status(500).json({ message: "Could not check availability, please try again." });
    }
}

module.exports = { checkAvailabilityOfOrder }