import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function CartItem({product}) {

  const cartContext = useContext(CartContext);
  const { removeFromCart, subtractFromCart, incrementCartProduct } = cartContext;

  return (
    <div className="flex flex-row items-center justify-between border-b-[1px] border-t-[1px] py-6">
        <img className='w-[100px] h-[100px] overflow-hidden object-contain' src={product.images[0]} alt="" />
        <h2>{product.title}</h2>
        <div className='flex flex-row border-[1px] border-gray-300'>
            <div className='bg-blue-900 w-[40px] h-[40px] text-white flex items-center justify-center opacity-90 hover:cursor-pointer' onClick={() => incrementCartProduct(product)}>+</div>
            <div className='w-[40px] h-[40px] flex items-center justify-center'>{product.amount}</div>
            <div className='bg-red-900 w-[40px] h-[40px] text-white flex items-center justify-center opacity-90 hover:cursor-pointer' onClick={() => subtractFromCart(product)}>-</div>
        </div>
        <div className='w-[40px] h-[40px] bg-red-400 hover:cursor-pointer' onClick={() => removeFromCart(product)}></div>
        <h2>{`$${(product.price)*(product.amount)}`}</h2>
    </div>
  )
}

export default CartItem