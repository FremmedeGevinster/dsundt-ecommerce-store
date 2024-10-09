import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext'
import CartItem from './CartItem';
import { useLocation } from 'react-router-dom';

function Cart() {

    const cartContext = useContext(CartContext);
    const { cart, total, payment } = cartContext;
    const location = useLocation();
    const [errorMessage, setErrorMessage] = useState("");

    return (
        <div className='px-4 sm:px-10 py-10'>
            <h2 className='text-[24px] w-[100%] max-w-[1200px] mx-auto pb-4 font-[500] flex justify-center md:block'>Shopping Cart</h2>
            <div className='flex flex-col md:flex-row max-w-[1200px] mx-auto'>

                <div className="leftSide w-[100%] md:w-[65%]">

                    <div className="products">
                        {cart?.map((item, index) => {
                            if (errorMessage?.product?.id === item?.id) {
                                return <CartItem product={item} key={index} itemKey={index} error={errorMessage} />
                            } else {
                                return <CartItem product={item} key={index} itemKey={index} />
                            }
                            
                        })}
                    </div>
                </div>
                <div className="rightSide sticky top-[25px] w-[100%] md:w-[35%] flex flex-col max-h-[300px] justify-between my-5 md:my-0 gap-6 items-center md:items-start mx-auto max-w-[420px]">
                    <h3 className='text-[24px] font-[450]'>Cart totals</h3>
                    <div className='flex flex-row justify-between w-full'>
                        <h3 className='text-[18px] font-[450]'>Subtotal:</h3>
                        <p className='text-[16px] text-pmGray'>${total} USD</p>
                    </div>
                    <div className='w-full'>
                        <h3 className='text-[18px] font-[450] w-full'>Shipping:</h3>
                        <div className='flex flex-row justify-between w-full'>
                            <p className='text-[16px] text-pmGray'>Free shipping</p>
                            <p className='text-[16px] text-pmGray'>$0 USD</p>
                        </div>
                    </div>
                    <div className='flex flex-row justify-between w-full'>
                        <h3 className='text-[18px] font-[450]'>Total:</h3>
                        <p className='text-[16px] text-pmOran'>${total} USD</p>
                    </div>

                    <div onClick={() => payment(setErrorMessage)} className='w-full max-w-[420px] h-[50px] bg-black rounded-md text-white text-[22px] font-[500] flex items-center justify-center hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>Proceed To Checkout</div>
                </div>
            </div>
        </div>
    )
}

export default Cart