import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/AuthContext'
import Signin from "../components/Signin"


// Only for logged in authenticated users:
const ProtectedRouter = ({children}) => {
    const AuthContext = useContext(UserContext);
    const { logout } = AuthContext;
    const navigate = useNavigate();

    useEffect(() => {
        const checkUserAuth = async () => {
            try {
                // Get auth response:
                const response = await fetch("http://localhost:4000/check-auth", {
                    method: "GET",
                    credentials: "include",
                });
                // Send any info back:
                if (response.ok) {
                    console.log("Successfull Authentication (ProtectedRouter)");
                } else {
                    console.error("Cookie Expired, (ProtectedRouter): " + response.statusText);
                    logout();
                    navigate("/signin", {
                        state: { message: "Your session has expired, please sign in again."}
                    });
                }
            } catch (error) {
                console.error("Error in ProtectedRouter: " + error.message);
            }
        }
        checkUserAuth();
    }, [logout, navigate]);
  
    return children
}

export default ProtectedRouter