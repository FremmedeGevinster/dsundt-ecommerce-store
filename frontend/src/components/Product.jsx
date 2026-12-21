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
    const imageCount = object.images?.length || 0;

    const nextPicture = () => { // Cycle through the product images, back to the first after the last
        if (imageCount > 1) setCurrentPic((currentPic + 1) % imageCount);
    }

    return (
        <div className='group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md'>

            {/* Image */}
            <div className='relative aspect-square overflow-hidden bg-gray-100'>
                <img
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${imageCount > 1 ? "cursor-pointer" : ""}`}
                    src={object.images?.[currentPic]}
                    onClick={nextPicture}
                    alt={object.title}
                />

                {object.sale && (
                    <span className='absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm'>
                        SALE
                    </span>
                )}

                <button
                    type="button"
                    onClick={() => handleFav(object)}
                    aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                    className='absolute right-3 top-3 flex items-center justify-center rounded-full bg-white/90 p-1.5 shadow-sm transition-transform duration-200 hover:scale-110'
                >
                    {isFav
                        ? <AiFillHeart className='text-red-500' size={22} />
                        : <AiOutlineHeart className='text-gray-800' size={22} />}
                </button>

                {/* Dots showing which image is visible, click one to jump to that image */}
                {imageCount > 1 && (
                    <div className='absolute bottom-2 left-1/2 flex -translate-x-1/2'>
                        {object.images.map((_, index) => (
                            <button
                                type="button"
                                key={index}
                                onClick={() => setCurrentPic(index)}
                                aria-label={`Show image ${index + 1}`}
                                aria-current={index === currentPic}
                                className='group/dot p-1.5' // padding makes the small dot easier to click
                            >
                                <span
                                    className={`block h-2 w-2 rounded-full shadow-sm transition-all duration-200 ${index === currentPic
                                        ? "scale-110 bg-white"
                                        : "bg-white/50 group-hover/dot:bg-white/80"
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Text */}
            <div className='flex flex-1 flex-col gap-2 p-3 sm:p-4'>
                <Link
                    to={`/product/${object.id}`}
                    className='line-clamp-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:text-pmOran sm:text-base'
                >
                    {object.title}
                </Link>

                <div className='mt-auto flex items-baseline gap-2'>
                    {object.sale ? (
                        <>
                            <span className='text-base font-semibold text-pmOran sm:text-lg'>${object.sale} USD</span>
                            <span className='text-sm text-gray-400 line-through'>${object.price}</span>
                        </>
                    ) : (
                        <span className='text-base font-semibold text-gray-900 sm:text-lg'>${object.price} USD</span>
                    )}
                </div>

                {displayButton && (
                    outOfStock ? (
                        <button type="button" disabled className='button mt-2 w-full'>
                            Out of Stock
                        </button>
                    ) : (
                        <button type="button" onClick={() => addToCart(object)} className='button mt-2 w-full'>
                            Add to cart
                        </button>
                    )
                )}
            </div>
        </div>
    )
}

export default Product