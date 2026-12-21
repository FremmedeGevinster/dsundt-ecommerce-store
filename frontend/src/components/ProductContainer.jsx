import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import Product from './Product'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext'

function ProductContainer({ displayProducts = [], limit = Infinity, displayCart = true }) {
  const { currentFavorites, addProductFavorite } = useContext(DBContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  // Add or remove a product from the user's favorites (saved to the DB through addProductFavorite)
  const toggleFavorite = (product) => {
    if (!user) return navigate("/signin");

    const id = String(product.id);
    const current = (currentFavorites || []).map(String);
    const updated = current.includes(id)
      ? current.filter((favId) => favId !== id)   // already a favorite: remove it
      : [...current, id];                         // not a favorite yet: add it

    addProductFavorite(updated);
  };

  // Only show complete products, up to the limit
  const visibleProducts = (Array.isArray(displayProducts) ? displayProducts : [])
    .filter((product) => product.title && product.description && product.price)
    .slice(0, limit);

  return (
    <div className='grid max-w-[1200px] grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'>
      {visibleProducts.map((product, index) => (
        <Product
          key={product.id || index}
          object={product}
          handleFav={toggleFavorite}
          displayButton={displayCart}
        />
      ))}
    </div>
  )
}

export default ProductContainer