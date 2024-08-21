import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import CartItem from './CartItem';

function Cart() {

    const [customCart, setCustomCart] = useState([]);
 
    const cartContext = useContext(CartContext);
    const { cart, total, payment, fetchCartItems } = cartContext;

  return (
    <div className='bg-gray-100 pb-24'>
        <div className='text-[36px] font-semibold mx-auto w-[80%] text-center py-8'>My shopping cart</div>
        <div className='bg-white w-[80%] mx-auto border-[1px] border-gray-300'>
            <div className='px-[4rem] py-[4rem] flex flex-col'>
                <div className="top pb-4 text-lg font-semibold text-gray-700">
                    Your items:
                </div>
                <div className='flex flex-col min-h-[250px]'>
                    {cart?.map(item => {
                        return <CartItem product={item} key={item.id}/>
                    })}
                </div>
                <div className="flex flex-row gap-8 justify-between py-8">
                    <div className='flex flex-row justify-between gap-4 px-6 py-3 border-[1px] items-center'>
                        <p className='text-[12px] text-gray-700 opacity-90 font-semibold'>Subtotal</p>
                        <p className='text-[12px] text-gray-700 opacity-90 font-semibold'>{`$${total}`}</p>
                    </div>
                    <div className='flex items-center justify-center px-6 py-3 border-[1px] bg-blue-900 hover:cursor-pointer'>
                        <p className='text-[12px] text-white opacity-90 font-semibold' onClick={() => {payment()}}>Checkout</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Cart