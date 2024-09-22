import React, { useContext, useEffect } from 'react'
import { UserContext } from '../context/AuthContext'
import { StorageContext } from '../context/StorageContext';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Navbar() {
    const AuthContext = useContext(UserContext);
    const Storage = useContext(StorageContext);
    const Cart = useContext(CartContext);
    const { user, updateUserInfo } = AuthContext;
    const { downloadURL, createUserFolder } = Storage;
    const { total, counter } = Cart;

    const handlePictureChange = async () => {
        console.log("staring function")
        try {
            await updateUserInfo({photoURL: "https://i.stack.imgur.com/34AD2.jpg", displayName: "Davido Bandito"});
            console.log("Updated photo!");
        } catch (error) {
            console.error(error)
        }
    }

    const defaultPhoto = async () => {
        const ans = await downloadURL("Default-pfp.png");
        try {
        await updateUserInfo({photoURL: ans});
        console.log("New profile picture added");
        } catch (error) {
        console.error(error)
        console.log("error in updating user info");
        }
    }

    if (user?.photoURL==undefined) {
        if (user?.email) {
            console.log("Updating pictore for default");
            defaultPhoto();
        }
    }

  return (
    <div className='w-full h-[100px] bg-gray-300'>
        <div className='flex justify-between h-[100%] items-center px-4 w-[100%]'>
            <div className='flex flex-row gap-4 items-center'>
                <Link to="/">HOME</Link>
                <div className='text-[12px]'>{`Number of items: ${counter}`}</div>
                <Link to="/cart">CART</Link>
            </div>
            {user ? (user?.photoURL ? <Link to="/account"><img className='rounded-full h-[50px] w-[50px] border-[1px] border-gray-400' src={user?.photoURL}/></Link> : <Link to="/account">Account</Link>) : <Link to="/signin">Login</Link>}
        </div>
    </div>
  )
}

export default Navbar