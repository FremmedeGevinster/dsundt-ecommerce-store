import { createContext, useState, useEffect, useContext } from "react";
import { db, auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth"
import { doc, setDoc, collection, getDocs, query, getDoc, updateDoc } from "firebase/firestore"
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

    const getStuff = async () => {
        const product = fetch("https://api.escuelajs.co/api/v1/products");
        await product.then(response => response.json()).then(items => { data = items });
        console.log("Successfully fetches products");
    }

    const maxQuota = async () => {
        const product = fetch("https://api.escuelajs.co/api/v1/products");
        await product.then(response => response.json()).then(items => { console.log(items) });
    }

    const addProduct = async (product) => {
        try {
            await setDoc(doc(db, "products", `${product.id}`), product);
            console.log("added item!");
        } catch (error) {
            console.error(error);
            console.log("Error in adding product");
        }
    }

    const addAllProducts = async () => {
        let happend = false;
        try {
            if (!happend) {
                await getStuff();
                data.forEach(product => {
                    addProduct(product);
                });
                console.log("Successfully added all products");
                happend = true;
            }
        } catch (error) {
            console.error(error);
            console.log("error adding all products");
        }
    }

    const fetchAllProducts = async () => {
        try {
            const q = query(collection(db, "products"));
            const response = await getDocs(q);
            setProducts(response);
        } catch (error) {
            console.error(error);
            console.log("error in fetching all products");
        }
    }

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
            if (uid) {
                // Construct a reference to the document containing ProductIDs for the user
                const favoritesRef = doc(db, "favorites", `${uid}`);

                // Get the document snapshot
                const docSnap = await getDoc(favoritesRef);

                // Check if the document exists
                if (docSnap.exists()) {
                    // Extract the ProductIDs array from the snapshot data
                    const productIDs = docSnap.data();
                    setCurrentFavorites(productIDs);
                    console.log("Successfully fetched favorites from database");
                    return productIDs; // Return the array
                } else {
                    console.log("Document does not exist");
                    return []; // Return an empty array if the document does not exist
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
                setCurrentFavorites(favoritesArray);
                const userRef = doc(db, "favorites", `${user.uid}`)
                await setDoc(userRef, {
                    ProductIDs: favoritesArray
                });
                console.log("Updated favorites to " + favoritesArray);
            }
        } catch (error) {
            console.error("Error adding product ID to favorites:", error);
        }
    }

    const fetchProductsSameCategory = (productID) => {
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
            console.error(`Error occured during fetching of orders: ${error}` )
        }
    }

    // ! Syncing favorites from DB, turned off to prevent excess firebase calls. 
    /* useEffect(() => {
        const getFavorites = async () => {
            const response = await fetchFavoriteProducts(user.uid); // Getting favorites from DB.
        }
        getFavorites();
    }, [user]); */

    return (
        <DBContext.Provider value={{ products, fetchFavoriteProducts, addProductFavorite, currentFavorites, changeRan, hasRan, fetchProductsSameCategory, addOrder, fetchOrders }}>
            {children}
        </DBContext.Provider>
    )
}