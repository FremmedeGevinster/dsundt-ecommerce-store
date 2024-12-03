import { createContext, useState, useEffect, useContext } from "react";
import { auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth"
import { UserContext } from "./AuthContext";

export const DBContext = createContext();

export const DBContextProvider = ({ children }) => {

    let data;
    const context = useContext(UserContext);
    const { user } = context;
    const [products, setProducts] = useState([]); // Current products in view;
    const [currentFavorites, setCurrentFavorites] = useState([]);
    const [hasRan, setHasRan] = useState(false);

    const changeRan = () => {
        setHasRan(true);
    }

    /* useEffect(() => { // On mount - fetch favorite products of user.
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser?.uid) {
                //fetchFavoriteProducts(currentUser.uid);
            }
        });
        return () => {
            unsubscribe();
        }
    }, []); */

    useEffect(() => { // Fetches and sets the produtcs to display
        const getProducts = async () => {
            const products = await fetchProductsBackend();
            setProducts(products);
        }
        getProducts();
    }, [])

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

    const fetchFavoriteProducts = async (uid) => { // Get favorite products of the user
        try {
            if (uid) { // If logged in:
                try {
                    const response = await fetch(`http://localhost:4000/favoriteProducts?userId=${user.uid}`, { // Get favorite products of the user
                        method: "GET",
                        credentials: "include",
                    });
                    if (response.ok) { // If no problems, add the favorites to the users FE by updating the state.
                        const productIDs = await response.json();
                        setCurrentFavorites(productIDs.data);
                        console.log("Successfully fetched favorites to the user");
                        return productIDs.data; // { ProductIDs: ["1", "2", "3"]}
                    } else {
                        const data = await response.json();
                        console.log(`Server error - fetching favorites: ${data.message}`)
                    }
                } catch (error) {
                    console.error(`Error occured during fetching of favorites: ${error}`)
                }

            }
        } catch (error) {
            console.error("Error fetching favorite products:", error);
            return []; // Return an empty array if an error occurs
        }
    };



    const addProductFavorite = async (favoritesArray) => { // Add a product to favorites
        try {
            if (user.uid) {
                const response = await fetch("http://localhost:4000/addFavoriteProducts", { // Update the favorite products of the user on backend
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        data: favoritesArray,
                        userId: user.uid,
                    })
                });
                if (response) { // If successfull, update the favorites on the FE
                    setCurrentFavorites(favoritesArray);
                }
            }
        } catch (error) {
            console.error("Error adding product ID to favorites:", error);
        }
    }

    const fetchProductsSameCategory = (productID) => { // Fetches products with same category, excluding the same product
        const currentItem = products.find(item => item.id === productID);
        const result = products.filter(product => {
            if (product.category.id === currentItem?.category.id && product.id !== currentItem.id) {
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


    // ! TESTING FUNCTIONS:


    /* const addOrder = async () => {
        try {
            const response = await fetch("http://localhost:4000/addOrder", {
                method: "POST",
                credentials: "include",
            });
            if (response.ok) {
                const data = await response.json();
                console.log(`Success updating orders: ${data.message}`);
            } else {
                const errorData = await response.json();
                console.log(`Error in updating orders: ${errorData.message}`);
            }

        } catch (error) {
            console.log("Error occured adding order: " + error);
        }
    } */

    const fetchOrders = async () => {
        try {
            const response = await fetch(`http://localhost:4000/orders?userId=${user?.uid}`, {
                method: "GET",
                credentials: "include",
            });
            if (response.ok) {
                const data = await response.json();
                console.log(`ORDER DATA FETCHED SUCCESSFULLY: ${data.data}`);
                return data.data;
            } else {
                const data = await response.json();
                console.log(`Order data failed: ${data.message}`);
                return null;
            }
        } catch (error) {
            console.error(`Error occured during fetching of orders: ${error}`)
        }
    }

    // ! Syncing favorites from DB, turned off to prevent excess firebase calls. 
     /* useEffect(() => { // Can in theory check currenet favorites and prevent update (setCurrentFavorites) for better UX
        const getFavorites = async () => {
            const response = await fetchFavoriteProducts(user.uid); // Getting favorites from DB.
        }
        getFavorites();
    }, [user]); */

    return (
        <DBContext.Provider value={{ products, fetchFavoriteProducts, addProductFavorite, currentFavorites, changeRan, hasRan, fetchProductsSameCategory, fetchOrders }}>
            {children}
        </DBContext.Provider>
    )
}