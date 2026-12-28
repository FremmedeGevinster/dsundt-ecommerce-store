import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom';
import { RiShoppingCartLine } from "react-icons/ri";
import { CartContext } from '../context/CartContext'
import CartItem from './CartItem';

// Formats a number as a price, e.g. 59 -> "$59.00"
const formatPrice = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount) || 0);

function Cart() {

    const { cart, total, payment } = useContext(CartContext);
    const [errorMessage, setErrorMessage] = useState("");

    const itemCount = (cart || []).reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);

    // An error that isn't about one specific product (e.g. checkout failed), shown above the button
    const generalError = errorMessage && !errorMessage?.product
        ? (errorMessage?.message || errorMessage?.error || "Something went wrong. Please try again.")
        : "";

    // Empty cart
    if (!cart || cart.length === 0) {
        return (
            <div className='px-4 py-10 sm:px-10 sm:py-12'>
                <div className='mx-auto max-w-[1200px]'>
                    <h1 className='mb-8 text-2xl font-semibold text-gray-900 sm:text-3xl'>Shopping cart</h1>
                    <div className='flex flex-col items-center rounded-xl bg-gray-50 px-6 py-16 text-center'>
                        <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm'>
                            <RiShoppingCartLine size={26} className='text-gray-500' />
                        </div>
                        <p className='font-medium text-gray-900'>Your cart is empty</p>
                        <p className='mt-1 text-sm text-gray-500'>Looks like you haven't added anything yet.</p>
                        <Link to="/categories" className='button mt-6'>Start shopping</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='px-4 py-10 sm:px-10 sm:py-12'>
            <div className='mx-auto max-w-[1200px]'>

                {/* Header */}
                <div className='mb-8 flex items-baseline justify-between gap-4'>
                    <h1 className='text-2xl font-semibold text-gray-900 sm:text-3xl'>Shopping cart</h1>
                    <span className='text-sm text-gray-500'>
                        {itemCount} {itemCount === 1 ? "item" : "items"}
                    </span>
                </div>

                <div className='grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px] lg:items-start'>

                    {/* Items */}
                    <div className='flex flex-col gap-4'>
                        {cart.map((item, index) => {
                            if (errorMessage?.product?.id === item?.id) {
                                return <CartItem product={item} key={item?.id ?? index} error={errorMessage} />
                            } else {
                                return <CartItem product={item} key={item?.id ?? index} />
                            }
                        })}
                    </div>

                    {/* Summary */}
                    <aside className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-28'>
                        <h2 className='text-lg font-semibold text-gray-900'>Order summary</h2>

                        <dl className='mt-6 flex flex-col gap-3 text-sm'>
                            <div className='flex justify-between text-gray-600'>
                                <dt>Subtotal</dt>
                                <dd>{formatPrice(total)}</dd>
                            </div>
                            <div className='flex justify-between text-gray-600'>
                                <dt>Shipping</dt>
                                <dd className='font-medium text-success_green'>Free</dd>
                            </div>
                            <div className='mt-2 flex justify-between border-t border-gray-200 pt-4 text-base'>
                                <dt className='font-semibold text-gray-900'>Total</dt>
                                <dd className='font-semibold text-pmOran'>{formatPrice(total)}</dd>
                            </div>
                        </dl>

                        {generalError && (
                            <p className='mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600'>{generalError}</p>
                        )}

                        <button
                            type="button"
                            onClick={() => payment(setErrorMessage)}
                            className='button mt-6 h-12 w-full text-base'
                        >
                            Proceed to checkout
                        </button>

                        <Link
                            to="/categories"
                            className='mt-4 block text-center text-sm text-gray-500 transition-colors duration-200 hover:text-pmOran'
                        >
                            or continue shopping
                        </Link>
                    </aside>
                </div>
            </div>
        </div>
    )
}

export default Cart