import { createContext, useEffect, useState } from "react";
import { signOut, onAuthStateChanged, signInWithPopup } from "firebase/auth"
import { auth, provider } from "../config/firebase"

export const UserContext = createContext();

export const AuthContextProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // true until Firebase has checked who is logged in

    useEffect(() => { // Keeps user login/logout state updated
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser); // the Firebase user, or null when logged out
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const logout = async () => { // Logs out the user
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error during logout: " + error);
        }
    }

    const googleLogin = async () => { // Logs in user with Google
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Google login error: " + error);
        }
    }

    return (
        <UserContext.Provider value={{ user, loading, logout, googleLogin }}>
            {children}
        </UserContext.Provider>
    )
}