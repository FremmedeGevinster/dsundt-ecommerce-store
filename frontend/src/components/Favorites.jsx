import React, { useContext, useEffect, useState } from 'react'
import { DBContext } from '../context/DataBaseContext'
import { UserContext } from '../context/AuthContext';
import ProductContainer from './ProductContainer';

function Favorites() {
    const DBCon = useContext(DBContext);
    const AuthCon = useContext(UserContext);
    const { products } = DBCon;
    const { user } = AuthCon;

    const [favorites, setFavorites] = useState([])

    const fetchFavorites = () => {
        const favorites = localStorage.getItem(user.uid);
        const result = products.filter(item => {
            if (favorites?.includes(item.id)) {
                return item;
            }
        })
        return result;
    }
    useEffect(() => {
        const result = fetchFavorites();
        setFavorites(result);
    }, [user])

  return (
    <div className='px-4 sm:px-10 py-10'>
        <div className='max-w-[1200px] mx-auto'>
        {favorites?.length < 1 ? 
            <div>No Favorites Yet</div>
            : 
            <div>
                <h2 className='text-[24px] pb-3 font-[500]'>Your Favorites ({favorites?.length})</h2>
                <ProductContainer displayProducts={favorites}/>
            </div>
            
        }   
        
        </div>  
    </div>
    
  )
}

export default Favorites