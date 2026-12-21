import React, { useContext, useState, useEffect } from 'react'
import Product from './Product'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';

function ProductContainer({ displayProducts = [], limit = Infinity, displayCart = true}) {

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
    <div className='grid md:grid-cols-4 grid-cols-2 max-w-[1200px] overflow-visible gap-2 sm:gap-4 md:gap-8 lg:gap-12'>
      {displayProducts?.map((product, key) => {
        if (product.title && product.description && product.price && key < limit) {
          return <Product object={product} fav={favoriteProducts} handleFav={handleFavorite} key={product.id || key} displayButton={displayCart} />
        }
      })}
    </div>
  )
}

export default ProductContainer