import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { UserContext } from '../context/AuthContext'

// Only for logged in authenticated users:
const ProtectedRouter = ({ children }) => {
    const { user, loading } = useContext(UserContext);

    // Firebase is still restoring the user (e.g. right after a page refresh)
    if (loading) return null;

    // Not logged in, send to sign in
    if (!user) {
        return <Navigate to="/signin" replace state={{ message: "Please sign in to view this page." }} />;
    }

    // Logged in, show the page
    return children;
}

export default ProtectedRouter