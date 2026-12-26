import React, { useContext, useState, useEffect, useRef } from 'react'
import { doc, onSnapshot } from "firebase/firestore";
import { db } from '../config/firebase';
import { CartContext } from '../context/CartContext'
import { UserContext } from '../context/AuthContext';
import { DBContext } from '../context/DataBaseContext';
import { Link, useSearchParams } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiCreditCard } from "react-icons/fi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";

// Formats a number as a price, e.g. 59 -> "$59.00", 59.999 -> "$60.00"
const formatPrice = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount) || 0);

// Formats a saved date, e.g. "2026-12-26T14:03:00.000Z" -> "Dec 26, 2026"
const formatDate = (isoDate) =>
    isoDate ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(isoDate)) : null;

function Orderconfirmation() {
    const AuthCon = useContext(UserContext);
    const { products, refreshProducts } = useContext(DBContext);
    const { resetCart } = useContext(CartContext)

    // Finds the full product (with images) for an ordered item
    const findProduct = (name) => (products || []).find((product) => product?.title === name);


    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");
    const { user } = AuthCon;

    const [data, setData] = useState(null)
    const [takingLong, setTakingLong] = useState(false);
    const handledOrder = useRef(false);

    // Once the order is confirmed: empty the cart and reload products so stock is up to date (only once)
    useEffect(() => {
        if (!data || handledOrder.current) return;
        handledOrder.current = true;

        if (user) localStorage.setItem(`cart ${user.uid}`, JSON.stringify([]));
        resetCart();
        refreshProducts?.();
    }, [data]);

    // If the order hasn't arrived after 20 seconds, show a message instead of spinning forever
    useEffect(() => {
        if (data) return;
        const timer = setTimeout(() => setTakingLong(true), 20000);
        return () => clearTimeout(timer);
    }, [data]);

    useEffect(() => { // Fetches any items from orderId URL. If no elements match, FB will automatically send any update as soon as it occurs.
        if (!user || !orderId || data !== null) return;

        const orderRef = doc(db, "orders", user.uid);

        const unsubscribe = onSnapshot(
            orderRef,
            (snapshot) => {
                if (!snapshot.exists()) return;

                const data = snapshot.data();

                const foundOrder = data[orderId];

                if (foundOrder) {
                    console.log("FOUND DATA");
                    setData(foundOrder);
                }
            },
            (error) => {
                console.error("Firestore listener error:", error);
            }
        );

        return () => unsubscribe();

    }, [user, orderId]);

    // Order still not found after waiting:
    if (!data && takingLong) {
        return (
            <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
                <p className="font-medium text-gray-900">
                    This is taking longer than expected
                </p>
                <p className="mt-2 text-sm text-gray-500">
                    Your payment may still be processing. Your order will appear in your order history as soon as it's confirmed.
                </p>
                <Link to="/orders" className="button mt-6">Go to my orders</Link>
            </div>
        );
    }

    // Loading screen:
    if (!data) {
        return (
            <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
                <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-gray-200 border-t-pmOran"></div>
                <p className="mt-5 font-medium text-gray-900">
                    Processing your order...
                </p>
                <p className="mt-1 text-sm text-gray-500">
                    Please wait while we confirm your payment.
                </p>
            </div>
        );
    }

    const sectionTitle = 'text-xs font-medium uppercase tracking-wider text-gray-400';
    const detailLabel = 'mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400';

    return (
        <div className='flex w-full justify-center px-4'>
            <div className='my-12 flex w-full max-w-[640px] flex-col gap-10'>

                {/* Header */}
                <div className='flex flex-col items-center gap-2 text-center'>
                    <IoMdCheckmarkCircleOutline size={"48px"} className='mb-2 text-success_green' />
                    <h1 className='text-2xl font-semibold text-gray-900 sm:text-3xl'>{`Order Confirmed, ${data.name}!`}</h1>
                    <p className='text-gray-500'>Thank you for your order from David online store.</p>
                    <p className='text-sm text-gray-400'>We have received your order successfully. Your order summary is below.</p>
                    <div className='mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-gray-500'>
                        <span className='rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700'>{`Order #${data.orderId}`}</span>
                        {data.createdAt && <span>Placed on {formatDate(data.createdAt)}</span>}
                    </div>
                </div>

                {/* Items + summary */}
                <section className='flex flex-col gap-4'>
                    <p className={sectionTitle}>Order items</p>
                    <ul className='flex flex-col divide-y divide-gray-100 border-y border-gray-100'>
                        {data?.items?.map((item, index) => {
                            const image = findProduct(item.name)?.images?.[0];
                            return (
                                <li key={`${item.name}-${index}`} className='flex items-center gap-4 py-4'>
                                    <div className='h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-100'>
                                        {image && <img src={image} alt={item.name} className='h-full w-full object-cover' />}
                                    </div>
                                    <div className='min-w-0 flex-1'>
                                        <p className='truncate text-sm font-medium text-gray-900'>{item.name}</p>
                                        <p className='mt-0.5 text-xs text-gray-500'>{`Qty ${item.quantity} × ${formatPrice(item.price)}`}</p>
                                    </div>
                                    <p className='shrink-0 text-sm font-medium text-gray-900'>{formatPrice(item.price * item.quantity)}</p>
                                </li>
                            );
                        })}
                    </ul>

                    <dl className='flex flex-col gap-2 text-sm'>
                        <div className='flex justify-between text-gray-500'>
                            <dt>Subtotal</dt>
                            <dd>{formatPrice(data.totalAmount)}</dd>
                        </div>
                        <div className='flex justify-between text-gray-500'>
                            <dt>Freight & shipping</dt>
                            <dd>{formatPrice(0)}</dd>
                        </div>
                        <div className='mt-2 flex justify-between border-t border-gray-100 pt-4 text-base'>
                            <dt className='font-semibold text-gray-900'>Grand Total</dt>
                            <dd className='font-semibold text-pmOran'>{formatPrice(data.totalAmount)}</dd>
                        </div>
                    </dl>
                </section>

                {/* Details */}
                <section className='grid grid-cols-1 gap-x-10 gap-y-8 rounded-xl bg-gray-50 p-6 sm:grid-cols-2'>
                    <div>
                        <p className={detailLabel}><FiCreditCard size={"14px"} /> Bill to</p>
                        <p className='text-sm font-medium text-gray-900'>{data.name}</p>
                        <p className='text-sm text-gray-600'>{`${data.address.line1}, ${data.address.postal_code}`}</p>
                        <p className='text-sm text-gray-600'>{`${data.address.city}, ${data.address.state}, ${data.address.country}`}</p>
                        <p className='mt-1 text-sm text-gray-500'>{data.email}</p>
                    </div>
                    <div>
                        <p className={detailLabel}><FaMapMarkerAlt size={"13px"} /> Ship to</p>
                        <p className='text-sm font-medium text-gray-900'>{data.name}</p>
                        <p className='text-sm text-gray-600'>{`${data.address.line1}, ${data.address.postal_code}`}</p>
                        <p className='text-sm text-gray-600'>{`${data.address.city}, ${data.address.state}, ${data.address.country}`}</p>
                        <p className='mt-1 text-sm text-gray-500'>{data.email}</p>
                    </div>
                    <div>
                        <p className={detailLabel}><MdOutlineLocalShipping size={"15px"} /> Shipping method</p>
                        <p className='text-sm text-gray-900'>UPS economy</p>
                    </div>
                    <div>
                        <p className={detailLabel}><FiCreditCard size={"14px"} /> Payment</p>
                        <p className='text-sm capitalize text-gray-900'>{data.paymentStatus}</p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Orderconfirmation