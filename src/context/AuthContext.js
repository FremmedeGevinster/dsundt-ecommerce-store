import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, signInWithPopup, updateProfile } from "firebase/auth"
import { auth, provider } from "../config/firebase"

export const UserContext = createContext();

export const AuthContextProvider = ({children}) => {

    const [user, setUser] = useState({});

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => {
            unsubscribe();
        }
    }, []);

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const login = async (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    const logout = async () => {
        return signOut(auth)

    }

    const updateUserInfo = async (object) => {
        return updateProfile(user, object)
    }

    const googleLogin = async () => {
        return signInWithPopup(auth, provider);
    }

    return (
        <UserContext.Provider 
            value = {{
                createUser,
                login,
                logout,
                user,
                googleLogin,
                updateUserInfo
            }}
        >
            {children}
        </UserContext.Provider>
    )
}