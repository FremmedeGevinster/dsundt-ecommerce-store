import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext';
import { RxCross2 } from "react-icons/rx";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai"


function CartItem({ product, itemKey, error }) {

  const cartContext = useContext(CartContext);
  const DBCon = useContext(DBContext);
  const AuthCon = useContext(UserContext);
  const navigate = useNavigate();

  const { removeFromCart, subtractFromCart, incrementCartProduct, cart } = cartContext;
  const { user } = AuthCon;
  const { currentFavorites, addProductFavorite } = DBCon;

  const [initialError, setInitialError] = useState(error);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (user) {
      const currentList = localStorage.getItem(`${user?.uid}`);
      if (currentList?.includes(`${product.id}`)) {
        setIsFav(true);
      } else {
        setIsFav(false);
      }
    }
  }, [currentFavorites])

  useEffect(() => {
    setInitialError(error);
  }, [error])

  useEffect(() => {
    if (initialError?.message) {
      if (product?.amount <= initialError?.product?.amount) {
        setInitialError("");
      }
    }
  }, [product?.amount])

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
      addProductFavorite(JSON.parse(updatedList));
    }
  }

  return (
    <div className={`max-w-[250px] mx-auto xs:max-w-[10000px] flex flex-col xs:flex-row items-center border-t-[1px] border-black py-6 md:mr-8 md:border-b-[0px] ${initialError?.message ? "border-[1px] border-red-500" : ""} ${cart?.length - 1 === itemKey ? "border-b-[1px]" : ""}`}>
      <div className="left max-w-[250px] flex flex-col gap-2 overflow-hidden">
        <div className="imageContainer relative max-h-[250px] min-w-[90px] min-h-[90px]">
          <Link to={`/product/${product.id}`}>
            <img className='object-fit w-full h-full rounded-md' src={product?.images[0]} />
            {product?.sale ? <div className='absolute bottom-0 left-0 w-[60px] bg-red-500 rounded-bl-md text-white text-center font-[500]'>SALE</div> : ""}
          </Link>
          <div onClick={() => handleFavorite(product)} className='absolute top-[5%] right-[5%] flex items-center justify-center'>
            {isFav ? <AiFillHeart className='text-red-500' size={30} /> : <AiOutlineHeart className="text-black bg-white rounded-full p-1" size={30} />}
          </div>
        </div>
      </div>
      <div className='flex flex-col gap-8 px-4'>
        <div className="Text flex flex-col gap-2">
          {initialError?.message ? `${initialError?.status}. Only ${initialError?.product.amount} left` : ""}
          <Link to={`/product/${product.id}`} className='font-[500] md:text-[18px] lg:text-[20px]'>{product?.title}</Link>
        </div>
        <div className={`right flex flex-row w-full max-w-[400px] justify-between gap-1 sm:gap-4 lg:gap-8`}>

          <div className="price min-w-[70px]">
            <h3 className='text-[16px] md:text-[18px] lg:text-[20px] font-[450]'>Price</h3>
            {product?.sale ? 
                        <div className='flex flex-col gap-0 itmes-center justify-center h-[45px]'>
                            <h3 className='text-pmOran text-[12px] sm:text-[14px] md:text-[15px] font-[400]'>${product?.sale} USD</h3>
                            <h3 className='text-pmGray text-[12px] sm:text-[14px] md:text-[15px] font-[400] line-through'>${product?.price} USD</h3>
                        </div>
                        : 
                        <h3 className='text-pmOran text-[12px] sm:text-[14px] md:text-[15px] font-[400]'>${product?.price} USD</h3>
                    }
          </div>
          <div className={`quantity select-none h-[45px] ${initialError?.message ? "" : ""}`}>
            <h3 className={`text-[16px] md:text-[18px] lg:text-[20px] font-[450]`}>Quantity</h3>
            <div className={`w-[75px] h-[20px] flex justify-between items-center px-[4px] flex-row ${product?.sale ? "h-[45px]" : ""}`}>
              <p onClick={() => subtractFromCart(product)} className='text-[14px] md:text-[15px] lg:text-[16px] hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>-</p>
              <p className='text-[16px] md:text-[18px] lg:text-[20px]'>{product?.amount}</p>
              <p onClick={() => incrementCartProduct(product)} className='text-[14px] md:text-[15px] lg:text-[16px] hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>+</p>
            </div>
          </div>
          <div className="total min-w-[71px] h-[45px]">
            <h3 className='text-[16px] md:text-[18px] lg:text-[20px] font-[450]'>Total</h3>
            <p className={`text-[12px] sm:text-[14px] md:text-[15px] text-pmOran ${product?.sale ? "h-[45px] text-center flex items-center justify-center" : ""}`}>${product?.sale ? product?.sale * product?.amount : product?.price * product?.amount} USD</p>
          </div>
          <RxCross2 className={`my-auto hover:cursor-pointer hover:opacity-80 active:opacity-[65%]`} size={"20px"} onClick={() => removeFromCart(product)} />
        </div>
      </div>

    </div>
  )
}

export default CartItem