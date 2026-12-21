import React, { useContext } from 'react'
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
    <div className='px-4 sm:px-10 py-10'>
        <div className='max-w-[1200px] mx-auto'>
        {favorites.length < 1 ?
            <div>No Favorites Yet</div>
            :
            <div>
                <h2 className='text-[24px] pb-3 font-[500]'>Your Favorites ({favorites.length})</h2>
                <ProductContainer displayProducts={favorites}/>
            </div>
        }
        </div>
    </div>
  )
}

export default Favorites