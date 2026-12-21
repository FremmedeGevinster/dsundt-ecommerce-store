import { createContext, useState, useContext, useEffect } from "react";
import { UserContext } from "./AuthContext";

export const CartContext = createContext();

export const CartContectProvider = ({ children }) => {

    const authCon = useContext(UserContext);
    const { user } = authCon

    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [counter, setCounter] = useState(0);
    const [hasRan, setHasRan] = useState(false)

    useEffect(() => { // When user is logged in, fetch their favorites from localstorage to display. Can let BE do this alone, but this application focueses on Localstorage for favorites, as it is quicker, although it is updated through BE afterwards to make sure its synced. (Localstorage updates, then its updated on DB)
        if (user) {
            const currentSaved = localStorage?.getItem(`cart ${user?.uid}`);
            if (currentSaved?.length > 0) { // If something exists from before, update cart
                const data = JSON.parse(currentSaved);
                console.log("setting data as: " + data);
                setCart(data);
                let counter = 0;
                data?.forEach(item => {
                    counter += item.amount;
                });
                setCounter(counter);
            }
        } else {
            setCart([]);
            setCounter(0);
        }
    }, [user])

    useEffect(() => { // When cart changes for the user, update the localstorage to keep track of current cart. Only removed when user removes items from cart or purchases said items.
        if (user?.uid) {
            if (!hasRan) {
                if (cart?.length === 0) {
                    return;
                } else {
                    localStorage.setItem(`cart ${user.uid}`, JSON.stringify(cart));
                }
            } else {
                localStorage.setItem(`cart ${user.uid}`, JSON.stringify(cart));
            }
            setHasRan(true);
        }
    }, [cart])

    useEffect(() => {
        const newTotal = (cart ?? []).reduce((accumulator, item) => {
            const price = item?.sale ? item.sale : item.price;
            return accumulator + (price * item.amount);
        }, 0);
        setTotal(newTotal);
    }, [cart]);

    const payment = async (setError) => {                       
        if (user) {
            const cartItems = fetchCartItems();
            if (cartItems.length === 0) {
                return
            }
            const token = await user.getIdToken();                
            fetch("http://localhost:4000/create-checkout-session", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token,           
                },
                body: JSON.stringify({
                    items: cartItems
                })
            }).then(res => {
                if (res.ok) return res.json()
                return res.json().then(json => Promise.reject(json))
            }).then(({ url }) => {
                window.location = url
            }).catch(e => {
                console.log(e.message);
                console.error(e.error)
                setError(e || "An unexpected error occurred.")
            });
        } else {
            window.location = "http://localhost:3000/signin";
        }

    }

    const fetchCartItems = () => { // Returns list of objects with id and amount based on cart
        try {
            const result = cart.map(item => ({
                id: item.id,
                amount: item.amount
            }));
            return result;
        } catch (e) {
            console.error(e)
        }

    }

    function addToCart(product) { // Adds the product to cart
        const foundItem = cart.find(item => item.id === product.id);
        if (foundItem) { // Item exist in cart
            const updatedCart = cart.map(item => { // Loop current cart
                if (item.id === product.id) { // Product already in cart
                    return { ...item, amount: foundItem.amount + 1 }
                } else {
                    return item;
                };
            });
            setCart(updatedCart); // update cart
        } else { // item doesnt exist in cart
            setCart([...cart, { ...product, amount: 1 }]); // adding item to cart
        }
        //setTotal(total + product?.sale ? product.sale : product.price);
        setCounter(counter + 1);
    }

    const removeFromCart = (product) => { // Removes item from cart
        const ItemExists = cart.find(item => item.id === product.id);
        if (ItemExists) {
            const updatedCart = cart.filter(item => item.id !== product.id);
            setCart(updatedCart);
            //setTotal(total - (product.price * product.amount));
            setCounter(counter - product.amount);
        } else {
            console.log("No such items in cart!");
        }
    }

    const subtractFromCart = (product) => { // Removes 1 of the said product from the cart - if 1 left, remove it.
        const ItemExists = cart.find(item => item.id === product.id);
        if (ItemExists) {
            if (ItemExists.amount === 1) {
                const updatedCart = cart.filter(item => item.id !== product.id);
                setCart(updatedCart);
            } else {
                const updatedCart = cart.map(item => {
                    if (item.id === product.id) {
                        return { ...item, amount: item.amount - 1 }
                    } else {
                        return item;
                    }
                });
                setCart(updatedCart);
            }
            //setTotal(total - product.price);
            setCounter(counter - 1);
        } else {
            console.log("No such items in cart!");
        }
    }

    const incrementCartProduct = (product) => { // Increment product amount
        const ItemExists = cart.find(item => item.id === product.id);
        if (ItemExists) {

            const updatedCart = cart.map(item => {
                if (item.id === product.id) {
                    return { ...item, amount: item.amount + 1 }
                } else {
                    return item;
                }
            });
            setCart(updatedCart);
            //setTotal(total + product?.sale ? product.sale : product.price);
            setCounter(counter + 1);
        } else {
            console.log("No such items in cart!");
        }
    }

    const resetCart = () => { // Resets all aspects of cart
        setCart([]);
        setTotal(0);
        setCounter(0);
    }

    return (
        <CartContext.Provider value={{ addToCart, removeFromCart, subtractFromCart, incrementCartProduct, total, counter, cart, payment, fetchCartItems, resetCart }}>
            {children}
        </CartContext.Provider>
    )
}