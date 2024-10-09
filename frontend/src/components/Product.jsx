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

    return (
        <div className=' bg-gray-100 flex flex-col rounded-md'>
            <div className='relative max-w-[300px]'>
                <img className='object-fit w-full h-full rounded-md' src={object.images[currentPic]} onClick={handleClick} alt="" />
                <div onClick={() => handleFav(object)} className='absolute top-[5%] right-[5%] flex items-center justify-center'>
                    {fav?.includes(`${object.id}`) ? <AiFillHeart className='text-red-500' size={30} /> : <AiOutlineHeart className="text-black bg-white rounded-full p-1" size={30} />}
                </div>
                {object?.sale ? <div className='absolute bottom-0 left-0 w-[60px] bg-red-500 rounded-bl-md text-white text-center font-[500]'>SALE</div> : ""}
            </div>
            <div className='textSection flex flex-col pt-2 justify-between h-full max-w-[300px]'>
                <Link to={`/product/${object?.id}`} className='text-[20px] font-[500]'>{object?.title}</Link>
                <div className='flex flex-row gap-4 items-center pb-2'>
                    {object?.sale ? 
                        <div className='flex flex-row gap-4 itmes-center'>
                            <h3 className='text-pmOran text-[16px] lg:text-[18px] font-[400]'>${object?.sale} USD</h3>
                            <h3 className='text-pmGray text-[16px] lg:text-[18px] font-[400] line-through'>${object?.price} USD</h3>
                        </div>
                        : 
                        <h3 className='text-pmOran text-[16px] lg:text-[18px] font-[400]'>${object?.price} USD</h3>
                    }
                </div>

            </div>
            {object.amount <= 0 ? <button className={`py-2 px-4 h-[30px] max-w-[140px] text-[13px] lg:text-[16px] font-[400] bg-white rounded-sm border-[1px] border-red-500 text-red-500 flex items-center justify-center ${displayButton ? "" : "hidden"}`}>Out of Stock</button> : <button className={`py-2 px-4 h-[30px] max-w-[140px] bg-black rounded-sm hover:opacity-75 active:opacity-65 text-white flex items-center justify-center ${displayButton ? "" : "hidden"}`} onClick={() => handleCart(object)}>Add to cart</button>}

        </div>
    )
}

export default Product