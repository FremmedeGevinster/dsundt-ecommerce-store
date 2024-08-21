import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { UserContext } from '../context/AuthContext'



const ProtectedRouter = ({children}) => {
    const AuthContext = useContext(UserContext);
    const { user } = AuthContext;
  
    if (!user) {
        return <Navigate to="/"/>
    }
    return children
}

export default ProtectedRouter