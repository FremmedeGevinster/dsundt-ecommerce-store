import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom';
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { CartContext } from '../context/CartContext';
import { DBContext } from '../context/DataBaseContext';

function Product({ object, handleFav, displayButton }) {
    const { addToCart } = useContext(CartContext);
    const { currentFavorites } = useContext(DBContext);

    const [currentPic, setCurrentPic] = useState(0);

    const isFav = (currentFavorites || []).map(String).includes(String(object.id));
    const outOfStock = object.amount <= 0;

    const nextPicture = () => { // Cycle through the product images, back to the first after the last
        setCurrentPic((currentPic + 1) % object.images.length);
    }

    return (
        <div className='bg-gray-100 flex flex-col rounded-md'>
            <div className='relative max-w-[300px]'>
                <img
                    className='object-fit w-full h-full rounded-md'
                    src={object.images[currentPic]}
                    onClick={nextPicture}
                    alt={object.title}
                />
                <button
                    onClick={() => handleFav(object)}
                    aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                    className='absolute top-[5%] right-[5%] flex items-center justify-center'
                >
                    {isFav
                        ? <AiFillHeart className='text-red-500' size={30} />
                        : <AiOutlineHeart className="text-black bg-white rounded-full p-1" size={30} />}
                </button>
                {object.sale && (
                    <div className='absolute bottom-0 left-0 w-[60px] bg-red-500 rounded-bl-md text-white text-center font-[500]'>SALE</div>
                )}
            </div>

            <div className='textSection flex flex-col pt-2 justify-between h-full max-w-[300px]'>
                <Link to={`/product/${object.id}`} className='text-[20px] font-[500]'>{object.title}</Link>
                <div className='flex flex-row gap-4 items-center pb-2'>
                    {object.sale ? (
                        <>
                            <h3 className='text-pmOran text-[16px] lg:text-[18px] font-[400]'>${object.sale} USD</h3>
                            <h3 className='text-pmGray text-[16px] lg:text-[18px] font-[400] line-through'>${object.price} USD</h3>
                        </>
                    ) : (
                        <h3 className='text-pmOran text-[16px] lg:text-[18px] font-[400]'>${object.price} USD</h3>
                    )}
                </div>
            </div>

            {displayButton && (
                outOfStock ? (
                    <button
                        disabled
                        className='py-2 px-4 h-[30px] max-w-[140px] text-[13px] lg:text-[16px] font-[400] bg-white rounded-sm border-[1px] border-red-500 text-red-500 flex items-center justify-center'
                    >
                        Out of Stock
                    </button>
                ) : (
                    <button
                        onClick={() => addToCart(object)}
                        className='button max-h-[30px] max-w-[140px] flex items-center justify-center'
                    >
                        Add to cart
                    </button>
                )
            )}
        </div>
    )
}

export default Product