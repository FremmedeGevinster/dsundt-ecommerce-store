import { createContext, useEffect, useState } from "react";
import { signOut, onAuthStateChanged, signInWithPopup, updateProfile } from "firebase/auth"
import { auth, provider } from "../config/firebase"

export const UserContext = createContext();

export const AuthContextProvider = ({children}) => {

    const [user, setUser] = useState(false);
    const [token, setToken] = useState("")
    const [error, setError] = useState("")

    useEffect(() => { // On mount keep user login/logout updated
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                console.log("Setting user as: " + currentUser);
                setUser(currentUser);
            } else {
                console.log("Setting user as none");
                setUser(false);
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    const logout = async () => { // Logs out the user
        try {
            const response = await fetch("http://localhost:4000/logout", { // Clears cookies (could maybe just be done FE?)
                method: "POST",
                credentials: "include",
            });
            if (response.ok) {
                console.log("Logout Successfull backend");
            } else {
                console.error("Logout failed, backend");
            }
        } catch (error) {
            console.Console.error("Error during logout - " + error)
        }
        setUser(false);
        return signOut(auth)

    }

    const updateUserInfo = async (object) => { // ? Not in use
        return updateProfile(user, object)
    }

    const googleLogin = async () => { // Logs in user with google
        try {
            // Fetch userIDtoken for firebase authentication
            const userCredential = await signInWithPopup(auth, provider);
            const idToken = await userCredential.user.getIdToken();

            const response = await fetch("http://localhost:4000/login", {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({ token: idToken }),
                credentials: "include", // include cookies
            });

            if (response.ok) {
                console.log("Login Successfull - Front End. HttpOnly cookie set");
            } else {
                console.log("Login Failed - Backend Authentication error (AuthContext)")
            }
        } catch (error) {
            console.error("Google login error: " + error);
        }
    }

    return (
        <UserContext.Provider 
            value = {{
                logout,
                googleLogin,
                user,
                updateUserInfo,
                token,
                error
            }}
        >
            {children}
        </UserContext.Provider>
    )
}