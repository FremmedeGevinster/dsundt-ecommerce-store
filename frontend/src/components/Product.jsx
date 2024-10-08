import React, { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";



function Product({ object, fav, handleFav, displayButton }) {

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
        addToCart(object);
    }

    //         <div className='relative sm:w-[250px] sm:h-[350px] max-w-[200px] sm:max-w-[1000px] h-[225px] md:w-[190px] lg:w-[250px]'>
    //         <div className='textSection flex flex-col pt-2 sm:max-w-[250px] md:max-w-[190px] lg:max-w-[250px] max-w-[200px]'>

    //             <div onClick={() => handleFav(object)} className={`w-[30px] h-[30px] rounded-full bg-[pink] absolute top-[5%] right-[5%] opacity-[80%] flex items-center justify-center`}>{(fav?.includes(`${object.id}`))?<AiFillHeart className='text-red-500' size={30} />:""}</div>



    return (
        <div className=' bg-gray-100 flex flex-col'>
            <div className='relative max-w-[300px]'>
                <img className='object-fit w-full h-full rounded-md' src={object.images[currentPic]} onClick={handleClick} alt="" />
                <div onClick={() => handleFav(object)} className='absolute top-[5%] right-[5%] flex items-center justify-center'>
                    {fav?.includes(`${object.id}`) ? <AiFillHeart className='text-red-500' size={30} /> : <AiOutlineHeart className="text-black bg-white rounded-full p-1" size={30} />}
                </div>
            </div>
            <div className='textSection flex flex-col pt-2 justify-between h-full'>
                <Link to={`/product/${object?.id}`} className='text-[20px] font-[500]'>{object?.title}</Link>
                <h3 className='text-pmOran text-[16px] lg:text-[18px] pb-2 font-[400]'>${object?.price} USD</h3>
            </div>
            {object.amount <= 0 ? <button className={`py-2 px-4 h-[30px] w-[140px] bg-white rounded-sm border-[1px] border-red-500 text-red-500 flex items-center justify-center ${displayButton ? "" : "hidden"}`}>Out of Stock</button> : <button className={`py-2 px-4 h-[30px] w-[140px] bg-black rounded-sm hover:opacity-75 active:opacity-65 text-white flex items-center justify-center ${displayButton ? "" : "hidden"}`} onClick={() => handleCart(object)}>Add to cart</button>}

        </div>
    )
}

export default Product