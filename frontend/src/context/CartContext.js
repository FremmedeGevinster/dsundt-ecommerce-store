import { createContext, useState, useContext, useEffect } from "react";
import { UserContext } from "./AuthContext";

export const CartContext = createContext();

export const CartContectProvider = ({ children }) => {

    const authCon = useContext(UserContext);
    const { user } = authCon

    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [counter, setCounter] = useState(0);

    useEffect(() => { // Updates cart from localstorage from last session.
        if (user) {
            const currentSaved = localStorage?.getItem(`cart ${user?.uid}`);
            if (currentSaved?.length > 0) { // If something exists from before, update cart
                const data = JSON.parse(currentSaved);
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

    useEffect(() => { // Updates localstorage (cart) on cart change.
        if (user?.uid) {
            localStorage.setItem(`cart ${user.uid}`, JSON.stringify(cart) || []);
        }
    }, [cart])

    useEffect(() => { // Updates cart price on cart change.
        const newTotal = (cart ?? []).reduce((accumulator, item) => {
            const price = item?.sale ? item.sale : item.price;
            return accumulator + (price * item.amount);
        }, 0);
        setTotal(newTotal);
    }, [cart]);

    const payment = async (setError) => {   // Handle purchase button                 
        if (user) {
            const cartItems = fetchCartItems();
            if (cartItems.length === 0) {
                return
            }
            const token = await user.getIdToken();
            fetch(`${process.env.REACT_APP_API_URL}/create-checkout-session`, {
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
                console.error("Checkout failed:", e)
                setError(e || "An unexpected error occurred.")
            });
        } else {
            window.location = `/signin`;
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
        if (foundItem) {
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
        setCounter(counter + 1);
    }

    const removeFromCart = (product) => { // Removes item from cart
        const ItemExists = cart.find(item => item.id === product.id);
        if (ItemExists) {
            const updatedCart = cart.filter(item => item.id !== product.id);
            setCart(updatedCart);
            setCounter(counter - product.amount);
        } else {
            console.warn(`Cart: product ${product.id} is not in the cart`);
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
            setCounter(counter - 1);
        } else {
            console.warn(`Cart: product ${product.id} is not in the cart`);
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
            setCounter(counter + 1);
        } else {
            console.warn(`Cart: product ${product.id} is not in the cart`);
        }
    }

    const setCartProductAmount = (product, newAmount) => { // Sets an exact quantity for a product in the cart (at least 1)
        const amount = Math.max(1, Math.floor(Number(newAmount) || 1));
        const updatedCart = cart.map(item =>
            item.id === product.id ? { ...item, amount } : item
        );
        setCart(updatedCart);
        setCounter(updatedCart.reduce((sum, item) => sum + item.amount, 0)); // keep the navbar badge in sync
    }

    const resetCart = () => { // Resets all aspects of cart
        setCart([]);
        setTotal(0);
        setCounter(0);
    }

    return (
        <CartContext.Provider value={{ addToCart, setCartProductAmount, removeFromCart, subtractFromCart, incrementCartProduct, total, counter, cart, payment, fetchCartItems, resetCart }}>
            {children}
        </CartContext.Provider>
    )
}