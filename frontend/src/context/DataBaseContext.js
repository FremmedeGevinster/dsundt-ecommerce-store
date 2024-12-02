import { createContext, useState, useEffect, useContext } from "react";
import { db, auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"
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

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser?.uid) {
                //fetchFavoriteProducts(currentUser.uid);
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    useEffect(() => {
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
            } {
                console.error("Error in fetching products from backend - DBCon");
            }
        } catch (error) {
            console.error(error);
            console.log("error in fetching all products from backend - DBCon");
        }
    }

    const fetchFavoriteProducts = async (uid) => { 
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



    const addProductFavorite = async (favoritesArray) => {
        try {
            if (user.uid) {
                const response = await fetch("http://localhost:4000/addFavoriteProducts", { // Update the favorite products of the user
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

    const fetchProductsSameCategory = (productID) => { // * No BE required, as No calls for DB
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


    const addOrder = async () => {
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
    }

    const fetchOrders = async () => {
        try {
            const response = await fetch(`http://localhost:4000/orders?userId=${user?.uid}`, {
                method: "GET",
                credentials: "include",
            });
            if (response.ok) {
                const data = await response.json();
                console.log(`ORDER DATA FETCHED SUCCESSFULLY: ${data.data}`);
            } else {
                const data = await response.json();
                console.log(`Order data failed: ${data.message}`);
            }
        } catch (error) {
            console.error(`Error occured during fetching of orders: ${error}`)
        }
    }

    const fetchFavorites = async () => {
        try {
            const response = await fetch(`http://localhost:4000/favoriteProducts?userId=${user.uid}`, {
                method: "GET",
                credentials: "include",
            });
            if (response.ok) {
                const data = await response.json();
                return data.data; // { ProductIDs: ["1", "2", "3"]}
            } else {
                const data = await response.json();
                console.log(`Server error - fetching favorites: ${data.message}`)
            }
        } catch (error) {
            console.error(`Error occured during fetching of favorites: ${error}`)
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
        <DBContext.Provider value={{ products, fetchFavoriteProducts, addProductFavorite, currentFavorites, changeRan, hasRan, fetchProductsSameCategory, addOrder, fetchOrders, fetchFavorites }}>
            {children}
        </DBContext.Provider>
    )
}