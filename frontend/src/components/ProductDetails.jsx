import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { DBContext } from '../context/DataBaseContext';
import { CartContext } from '../context/CartContext';

function ProductDetails() {
    const DB = useContext(DBContext);
    const CartCon = useContext(CartContext);

    const { products } = DB;
    const { addToCart } = CartCon;

    const [currentItem, setCurrentItem] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        setCurrentItem(products.find((item) => {
            return item.id == id;
        }));
    }, [products])    

  return (
    <div>
        {currentItem?.title}
        <img src={currentItem?.images[0]} alt="" className='h-[350px]'/>
        <button className='bg-red-500 py-2 px-6' onClick={() => {addToCart(currentItem)}}>Add to cart</button>
    </div>
  )
}

export default ProductDetails