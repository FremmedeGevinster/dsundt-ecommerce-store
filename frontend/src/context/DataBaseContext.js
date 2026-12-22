import { createContext, useState, useEffect, useContext } from "react";
import { auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth"
import { UserContext } from "./AuthContext";

export const DBContext = createContext();

export const DBContextProvider = ({ children }) => {

    const context = useContext(UserContext);
    const { user } = context;
    const [products, setProducts] = useState([]); // Current products in view;
    const [currentFavorites, setCurrentFavorites] = useState([]);
    const [hasRan, setHasRan] = useState(false);

    const changeRan = () => {
        setHasRan(true);
    }

    // Loads products from the backend. Runs on app start, and again after an order
    const refreshProducts = async () => {
        const data = await fetchProductsBackend();   // your existing fetch function
        if (data) setProducts(data);
    };

    useEffect(() => {
        refreshProducts();
    }, []);

    // ...and in the provider:
    <DBContext.Provider value={{ products, refreshProducts, /* ...the rest */ }}></DBContext.Provider>

    useEffect(() => { // On mount - fetch favorite products of user.
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser?.uid) {
                fetchFavoriteProducts();
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    const fetchProductsBackend = async () => { // Getting the product list that the backend has stored, includes stock.
        try {
            const response = await fetch("http://localhost:4000/products", {
                method: "get"
            });
            if (response.ok) { // If response, return the productlist.
                const products = await response.json();
                return products.productList;
            } else {
                console.error("Error in fetching products from backend - DBCon");
            }
        } catch (error) {
            console.error(error);
            console.log("error in fetching all products from backend - DBCon");
        }
    }

    const fetchFavoriteProducts = async () => { // Get favorite products of the user
        if (!user) return [];
        try {
            const token = await user.getIdToken();
            const response = await fetch(`http://localhost:4000/favoriteProducts`, {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token,
                },
            });
            if (response.ok) { // Add the favorites to the user's FE by updating the state
                const productIDs = await response.json();
                const favoriteIDs = productIDs.data?.ProductIDs || [];
                setCurrentFavorites(favoriteIDs);
                return productIDs.data; // { ProductIDs: ["1", "2", "3"]}
            } else {
                const data = await response.json();
                console.log(`Server error - fetching favorites: ${data.message}`);
                return [];
            }
        } catch (error) {
            console.error("Error fetching favorite products:", error);
            return []; // Return an empty array if an error occurs
        }
    };



    const addProductFavorite = async (favoritesArray) => { // Add a product to favorites
        if (!user) return;                                     // Not logged in, do nothing
        try {
            const token = await user.getIdToken();             // Get the Firebase token
            const response = await fetch("http://localhost:4000/addFavoriteProducts", { // Update the favorite products of the user on backend
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token,        // Send the token
                },
                body: JSON.stringify({
                    data: favoritesArray,                      // no userId, the server takes it from the token
                })
            });
            if (response.ok) { // If successful, update the favorites on the FE
                setCurrentFavorites(favoritesArray);
            } else {
                const data = await response.json();
                console.log(`Server error - updating favorites: ${data.message}`);
            }
        } catch (error) {
            console.error("Error adding product ID to favorites:", error);
        }
    }

    const fetchProductsSameCategory = (productID) => { // Fetches products with same category, excluding the same product
        const currentItem = products.find(item => item.id === productID);
        const result = products.filter(product => {
            if (product?.category === currentItem?.category && product.id !== currentItem.id) {
                return product;
            }
        });
        var newArray = []
        if (result.length <= 4) {
            newArray = result;
            return newArray;
        } else {
            const usedNumbers = []
            while (newArray.length < 4) {
                var newNumber = Math.floor(Math.random() * result.length);
                while (!(usedNumbers.includes(newNumber))) {
                    newArray.push(result[newNumber]);
                    usedNumbers.push(newNumber);
                }
            }
        }
        return newArray
    }

    const fetchOrders = async () => {
        if (!user) return null;
        try {
            const token = await user.getIdToken();
            const response = await fetch(`http://localhost:4000/orders`, {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token,
                },
            });
            if (response.ok) {
                const data = await response.json();
                return data.data;
            } else {
                const data = await response.json();
                console.log(`Order data failed: ${data.message}`);
                return null;
            }
        } catch (error) {
            console.error(`Error occured during fetching of orders: ${error}`)
            return null;                                                // CHANGED: return null on error too
        }
    }

    // ! Syncing favorites from DB, turned off to prevent excess firebase calls. 
    useEffect(() => { // Get the user's favorites from DB when the user is known
        if (!user) {
            setCurrentFavorites([]); // logged out (or not loaded yet), no favorites
            return;
        }
        fetchFavoriteProducts();
    }, [user]);

    return (
        <DBContext.Provider value={{ products, refreshProducts, fetchFavoriteProducts, addProductFavorite, currentFavorites, changeRan, hasRan, fetchProductsSameCategory, fetchOrders }}>
            {children}
        </DBContext.Provider>
    )
}