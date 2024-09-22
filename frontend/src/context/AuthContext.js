import { createContext, useEffect, useState } from "react";
import { signOut, onAuthStateChanged, signInWithPopup, updateProfile } from "firebase/auth"
import { auth, provider } from "../config/firebase"

export const UserContext = createContext();

export const AuthContextProvider = ({children}) => {

    const [user, setUser] = useState(false || window.localStorage.getItem("auth")==="true");
    const [token, setToken] = useState("")

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(true);
                window.localStorage.setItem("auth", "true");
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (token) {
            console.log("Token: " + token);
        }
    }, [token])

    const logout = async () => {
        try {
            const response = await fetch("http://localhost:4000/logout", {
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
        window.localStorage.setItem("auth", "false");
        return signOut(auth)

    }

    const updateUserInfo = async (object) => {
        return updateProfile(user, object)
    }

    const googleLogin = async () => {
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
                user,
                googleLogin,
                updateUserInfo,
                token
            }}
        >
            {children}
        </UserContext.Provider>
    )
}