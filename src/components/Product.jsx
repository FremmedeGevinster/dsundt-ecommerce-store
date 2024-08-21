import React, { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Product({object, fav, handleFav}) {

    const cartStuff = useContext(CartContext);
    const userStuff = useContext(UserContext);
    const { addToCart } = cartStuff;
    const { user } = userStuff;
    const navigate = useNavigate();

    const [currentPic, setCurrentPic] = useState(0);
    
    const handleClick = () => {
        if (currentPic < object.images.length - 1) {
            setCurrentPic(currentPic + 1);
        } else {
            setCurrentPic(0);
        }
    }

    const handleCart = (object) => {
        if (user) {
            addToCart(object);
        } else {
            navigate("/signin");
        }
        
    }

  return (
    
    <div className='max-w-[275px] bg-gray-100 flex flex-col'>
        <div className='relative'>
            <img src={object.images[currentPic]} onClick={handleClick} alt="" />
            <div onClick={() => handleFav(object)} className={`w-[30px] h-[30px] rounded-full bg-[pink] absolute top-[5%] right-[5%] opacity-[80%] flex items-center justify-center`}>{(fav?.includes(`${object.id}`))?<div className='w-[15px] h-[15px] rounded-full bg-red-600 absolute r-[50%] opacity-90'></div>:""}</div>
        </div>
        <div className='overflow-auto'>
            <Link to={`/product/${object.id}`}>{object.title}</Link>
            <h3>Price: <span className='text-red-500'>{object.price}$</span></h3>
            <p className='text-[10px]'>{object.description}</p>
        </div>
        <button className='py-2 px-4 bg-red-300 active:opacity-70' onClick={() => handleCart(object)}>BUY</button>
    </div>
  )
}

export default Product