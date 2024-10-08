import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext'
import { RxCross2 } from "react-icons/rx";


function CartItem({ product, itemKey }) {

  const cartContext = useContext(CartContext);
  const { removeFromCart, subtractFromCart, incrementCartProduct, cart } = cartContext;

  return (
    <div className={`max-w-[250px] mx-auto xs:max-w-[10000px] flex flex-col xs:flex-row items-center border-t-[1px] border-black py-6 md:mr-8 md:border-b-[0px] ${cart?.length - 1 === itemKey ? "border-b-[1px]" : ""}`}>
      <div className="left max-w-[250px] flex flex-col gap-2 overflow-hidden">
        <Link to={`/product/${product.id}`} className="imageContainer max-h-[250px] min-w-[90px] min-h-[90px]">
          <img className='object-fit w-full h-full rounded-md' src={product?.images[0]} />
        </Link>
      </div>
      <div className='flex flex-col gap-8 px-4'>
        <div className="Text flex flex-col gap-2">
          <Link to={`/product/${product.id}`} className='font-[500] md:text-[18px] lg:text-[20px]'>{product?.title}</Link>
        </div>
        <div className="right flex flex-row w-full max-w-[400px] justify-between gap-1 sm:gap-4 lg:gap-8">

          <div className="price min-w-[70px]">
            <h3 className='text-[16px] md:text-[18px] lg:text-[20px] font-[450]'>Price</h3>
            <p className='text-[12px] sm:text-[14px] md:text-[15px] text-pmGray'>${product.price} USD</p>
          </div>
          <div className="quantity select-none">
            <h3 className='text-[16px] md:text-[18px] lg:text-[20px] font-[450]'>Quantity</h3>
            <div className='w-[75px] h-[20px] flex justify-between items-center px-[4px] flex-row'>
              <p onClick={() => subtractFromCart(product)} className='text-[14px] md:text-[15px] lg:text-[16px] hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>-</p>
              <p className='text-[16px] md:text-[18px] lg:text-[20px]'>{product?.amount}</p>
              <p onClick={() => incrementCartProduct(product)} className='text-[14px] md:text-[15px] lg:text-[16px] hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>+</p>
            </div>
          </div>
          <div className="total min-w-[71px]">
            <h3 className='text-[16px] md:text-[18px] lg:text-[20px] font-[450]'>Total</h3>
            <p className='text-[12px] sm:text-[14px] md:text-[15px] text-pmOran'>${product?.price * product?.amount} USD</p>
          </div>
          <RxCross2 className='my-auto hover:cursor-pointer hover:opacity-80 active:opacity-[65%]' size={"20px"} onClick={() => removeFromCart(product)} />
        </div>
      </div>

    </div>
  )
}

export default CartItem