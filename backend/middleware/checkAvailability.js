const { fetchCurrentProducts, checkAvailability } = require("../controllers/productController");

const checkAvailabilityOfOrder = (req, res, next) => { // Middleware to check availability of the order
    const requestItems = req.body.items;
    const currentProducts = fetchCurrentProducts();
    
    for (const orderItem of requestItems) { 
        const currentProduct = currentProducts.find((item) => item.id === orderItem.id);
        
        if (currentProduct) {
            if (orderItem.amount > currentProduct.amount) {
                // If out of stock, send a response and exit
                return res.status(400).json({
                    message: `Item "${currentProduct.title}" is out of stock. Available amount: ${currentProduct.amount}, requested amount: ${orderItem.amount} - checkAvailability`,
                    status: 'Out of Stock',
                    product: currentProduct,
                });
            }
        } else {
            console.log(`No such item - (checkAvailability backend)`);
            return res.status(400).json({ message: "No such item found while checking availability" });
        }
    }

    console.log(`All items in availability`);
    next(); // Only call next() if all checks are passed
}

module.exports = { checkAvailabilityOfOrder }