import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext';
import { RxCross2 } from "react-icons/rx";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai"

function CartItem({ product, error }) {
  const { removeFromCart, subtractFromCart, incrementCartProduct, setCartProductAmount } = useContext(CartContext);
  const { currentFavorites, addProductFavorite } = useContext(DBContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [currentError, setCurrentError] = useState(error);
  const [draftAmount, setDraftAmount] = useState(1);

  // Show a new stock error when the cart page gets one
  useEffect(() => {
    setCurrentError(error);
  }, [error]);

  // Hide the stock error once the quantity is lowered to what's available
  useEffect(() => {
    if (currentError?.message && product.stock <= currentError?.product?.stock) {
      setCurrentError("");
    }
  }, [product.stock]);

  useEffect(() => {
    setDraftAmount(String(product.amount));
  }, [product.amount]);

  const commitAmount = () => {
    const value = parseInt(draftAmount, 10);
    if (!value || value < 1) {
      setDraftAmount(String(product.amount)); // empty, 0 or invalid: go back to the current amount
      return;
    }
    if (value !== product.amount) setCartProductAmount(product, value);
  };

  const hasError = Boolean(currentError?.message);
  const isFav = (currentFavorites || []).map(String).includes(String(product.id));
  const unitPrice = product.sale || product.price;
  const lineTotal = unitPrice * product.amount;

  // Add or remove this product from the user's favorites
  const toggleFavorite = () => {
    if (!user) return navigate("/signin");

    const id = String(product.id);
    const current = (currentFavorites || []).map(String);
    const updated = current.includes(id)
      ? current.filter((favId) => favId !== id)
      : [...current, id];

    addProductFavorite(updated);
  };

  const handleOutOfStock = () => {
    if (product.amount <= product.stock + 1) {
      setCurrentError(null);
    }
  }

  const stepButton = 'flex h-8 w-8 items-center justify-center text-lg text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-pmOran';

  return (
    <div className={`relative flex flex-col gap-4 rounded-lg border bg-white p-4 shadow-sm sm:flex-row ${hasError ? "border-red-400 ring-1 ring-red-200" : "border-gray-200"}`}>

      {/* Image */}
      <div className='relative h-28 w-28 shrink-0 self-center overflow-hidden rounded-md bg-gray-100 sm:self-start'>
        <Link to={`/product/${product.id}`}>
          <img className='h-full w-full object-cover' src={product.images?.[0]} alt={product.title} />
        </Link>
        {product.sale && (
          <span className='absolute left-1.5 top-1.5 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white'>
            SALE
          </span>
        )}
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          className='absolute right-1.5 top-1.5 rounded-full bg-white/90 p-1 shadow-sm transition-transform duration-200 hover:scale-110'
        >
          {isFav ? <AiFillHeart className='text-red-500' size={18} /> : <AiOutlineHeart className='text-gray-800' size={18} />}
        </button>
      </div>

      {/* Details */}
      <div className='flex flex-1 flex-col gap-3'>
        <div className='pr-8'>
          <Link
            to={`/product/${product.id}`}
            className='font-medium text-gray-900 transition-colors duration-200 hover:text-pmOran md:text-lg'
          >
            {product.title}
          </Link>
          <div className='mt-1 flex items-baseline gap-2 text-sm'>
            {product.sale ? (
              <>
                <span className='font-medium text-pmOran'>${product.sale} USD</span>
                <span className='text-gray-400 line-through'>${product.price}</span>
              </>
            ) : (
              <span className='text-gray-600'>${product.price} USD</span>
            )}
          </div>
        </div>

        {hasError && (
          <p className='rounded-md bg-red-50 px-3 py-2 text-sm text-red-600'>
            {currentError.status}. Only {currentError.product?.stock} left.
          </p>
        )}

        <div className='mt-auto flex items-end justify-between gap-4'>
          <div>
            <p className='mb-1 text-xs text-gray-500'>Quantity</p>
            <div className='flex select-none items-center overflow-hidden rounded-full border border-gray-300'>
              <button type="button" onClick={() => { subtractFromCart(product); handleOutOfStock() }} aria-label="Decrease quantity" className={stepButton}>
                −
              </button>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                value={draftAmount}
                onChange={(e) => setDraftAmount(e.target.value)}
                onBlur={commitAmount}
                onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
                aria-label="Quantity"
                className='w-10 bg-transparent text-center text-sm font-medium outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
              />              <button type="button" onClick={() => incrementCartProduct(product)} aria-label="Increase quantity" className={stepButton}>
                +
              </button>
            </div>
          </div>

          <div className='text-right'>
            <p className='text-xs text-gray-500'>Total</p>
            <p className='text-lg font-semibold text-gray-900'>${lineTotal.toFixed(2)} USD</p>
          </div>
        </div>
      </div>

      {/* Remove */}
      <button
        type="button"
        onClick={() => removeFromCart(product)}
        aria-label="Remove from cart"
        className='absolute right-3 top-3 rounded-full p-1.5 text-gray-500 transition-colors duration-200 hover:bg-gray-100 hover:text-red-500'
      >
        <RxCross2 size={18} />
      </button>
    </div>
  )
}

export default CartItem