import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { AiOutlineHeart } from "react-icons/ai";
import { DBContext } from '../context/DataBaseContext'
import ProductContainer from './ProductContainer';

function Favorites() {
    const { products, currentFavorites } = useContext(DBContext);

    // Turn both sides into strings so 3 and "3" match
    const favoriteIDs = (currentFavorites || []).map(String);

    const favorites = (products || []).filter((product) =>
        favoriteIDs.includes(String(product.id))
    );

  return (
    <div className='px-4 py-10 sm:px-10 sm:py-12'>
        <div className='mx-auto max-w-[1200px]'>

            {/* Header */}
            <div className='mb-8 flex items-baseline justify-between gap-4'>
                <h1 className='text-2xl font-semibold text-gray-900 sm:text-3xl'>Your favorites</h1>
                {favorites.length > 0 && (
                    <span className='text-sm text-gray-500'>
                        {favorites.length} {favorites.length === 1 ? "item" : "items"}
                    </span>
                )}
            </div>

            {favorites.length < 1 ?
                <div className='flex flex-col items-center rounded-xl bg-gray-50 px-6 py-16 text-center'>
                    <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm'>
                        <AiOutlineHeart size={28} className='text-red-500' />
                    </div>
                    <p className='font-medium text-gray-900'>No favorites yet</p>
                    <p className='mt-1 max-w-sm text-sm text-gray-500'>
                        Tap the heart on any product to save it here for later.
                    </p>
                    <Link to="/categories" className='button mt-6'>Browse products</Link>
                </div>
                :
                <ProductContainer displayProducts={favorites}/>
            }
        </div>
    </div>
  )
}

export default Favorites