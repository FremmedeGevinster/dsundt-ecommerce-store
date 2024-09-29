import React, { useContext, useState, useEffect } from 'react'
import Product from './Product'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';

function ProductContainer() {

  const DBCon = useContext(DBContext);
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const { products, addProductFavorite, currentFavorites, changeRan, hasRan } = DBCon;
  const AuthUser = useContext(UserContext);

  const { user } = AuthUser;
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.uid) {
      setFavoriteProducts(localStorage.getItem(user.uid));
    }
  }, [user]);

  useEffect(() => {
    if (JSON.stringify(currentFavorites?.ProductIDs) && !hasRan) {
      const result = JSON.stringify(currentFavorites?.ProductIDs);
      setFavoriteProducts(result);
      localStorage.setItem(`${user.uid}`, result);
      console.log("Synced list from DB successfully");
      changeRan();
    }
  }, [currentFavorites, hasRan])

  const handleFavorite = (object) => {
    if (!user) { // 
      navigate("/signin")
    } else {
        let currentFav = localStorage.getItem(`${user.uid}`);
      if (!currentFav) {
        currentFav = [];
      } else {
        currentFav = JSON.parse(currentFav);
      }
      if (currentFav.includes(`${object.id}`)) { // If already favorites, remove it.
        const newArray = [...currentFav].filter(item => item !== `${object.id}`);
        localStorage.setItem(`${user.uid}`, JSON.stringify(newArray));
      } else { // Not already in favorites: add it.
        currentFav.push(`${object.id}`);
        localStorage.setItem(`${user.uid}`, JSON.stringify(currentFav));
      }
      const updatedList = localStorage.getItem(`${user.uid}`);
      setFavoriteProducts(updatedList);
      addProductFavorite(JSON.parse(updatedList));
    }
  }

  return (
    <div className='py-8'>
        <p></p>
        <div className='flex flex-row flex-wrap max-w-[80%] mx-auto gap-4 justify-center'>
          {products.map((product, key) => {
            if (product.images.length > 1 && product.title && product.description && product.price) {
                return <Product object={product} fav={favoriteProducts} handleFav={handleFavorite} key={key}/>
            }
          })}
        </div>
        
    </div>

  )
}

export default ProductContainer