import React, { useContext, useState, useEffect } from 'react'
import { doc, onSnapshot } from "firebase/firestore";
import { db } from '../config/firebase';
import { UserContext } from '../context/AuthContext';
import { useSearchParams } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiCreditCard } from "react-icons/fi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";

function Orderconfirmation() {
    const AuthCon = useContext(UserContext);


    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");
    const { user } = AuthCon;

    const [data, setData] = useState(null)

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

    return (
        data ? <div className='flex justify-center w-full'>
            <div className='max-w-[800px] min-w-[320px] flex justify-center flex-col gap-10 my-10 p-2'>
                <div id='ConfirmationText' className='flex flex-col gap-3 justify-center text-center border-[1px] border-success_green rounded-[5px] p-10'>
                    <IoMdCheckmarkCircleOutline size={"60px"} color='#50C878' className='mx-auto' />
                    <h1 className='text-green-700 text-lg'>{`Order Confirmed, ${data.name}!`}</h1>
                    <p className='text-green-600'>{`Thank you for your order from David online store`}</p>
                    <p className='text-green-600'>We have recieved your order successfully. Your order summary is below.</p>
                </div>
                <div id='OrderInfo' className='bg-[#fde893]/45 rounded-[5px] p-1 z-0 flex flex-col gap-2'>
                    <div className='flex flex-col gap-2 z-10 bg-white rounded-[5px] p-3'>
                        <p>{`Order: #${data.orderId}`}</p>
                        <p>{`Placed on .....`}</p>
                    </div>
                    <div className='flex flex-col gap-2 z-10 bg-white rounded-[5px] p-3'>
                        <div>
                            <p className=''>Order items</p>
                        </div>
                        <div className='flex flex-col gap-3 px-2'>
                            {data?.items?.map((item) => {
                                return (
                                    <div key={`${item.name}`} className='flex justify-between items-center'>
                                        <div>
                                            <p className='text-sm sm:max-w-[300px] max-w-[220px]'>{item.name}</p>
                                        </div>
                                        <div className='flex items-end flex-col'>
                                            <p className='text-xs'>{`Qty: ${item.quantity}`}</p>
                                            <p className='text-sm'>{`${item.price * item.quantity}$`}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    <div className='flex flex-col gap-2 z-10 bg-white rounded-[5px] p-3'>
                        <p className=''>Order Summary</p>
                        <div className='flex flex-col gap-2'>
                            <div className='flex justify-between text-sm'>
                                <p>Subtotal</p>
                                <p>{`${data.totalAmount}$`}</p>
                            </div>
                            <div className='flex justify-between text-sm'>
                                <p>Freight & shipping</p>
                                <p>0$</p>
                            </div>
                        </div>
                        <div className='flex justify-between border-t-[1px] border-[#fde893] pt-1'>
                            <p className=''>Grand Total</p>
                            <p className='text-orange-600'>{`${data.totalAmount}$`}</p>
                        </div>
                    </div>
                </div>
                <div className='shipping grid grid-cols-1 text-center sm:text-start sm:grid-cols-2 sm:gap-10 gap-3'>
                    <div id='bill' className='flex flex-col gap-2 border-[1px] border-black/20 rounded-[5px] p-3'>
                        <div className='flex gap-3 items-center mx-auto sm:mx-0'>
                            <FiCreditCard size={"20px"} color='blue' />
                            <p className='text-md'>Bill to</p>
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-md'>{data.name}</p>
                            <p className='text-sm'>{`${data.address.line1}, ${data.address.postal_code}`}</p>
                            <p className='text-sm'>{`${data.address.city}, ${data.address.state}, ${data.address.country}`}</p>
                        </div>
                        <div>
                            <p>{data.email}</p>
                        </div>
                    </div>
                    <div id='ship' className='flex flex-col gap-2 border-[1px] border-black/20 rounded-[5px] p-3'>
                        <div className='flex gap-3 items-center mx-auto sm:mx-0'>
                            <FaMapMarkerAlt size={"20px"} color='#50C878' />
                            <p className='text-md'>Ship to</p>
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-md'>{data.name}</p>
                            <p className='text-sm'>{`${data.address.line1}, ${data.address.postal_code}`}</p>
                            <p className='text-sm'>{`${data.address.city}, ${data.address.state}, ${data.address.country}`}</p>
                        </div>
                        <div>
                            <p>{data.email}</p>
                        </div>
                    </div>
                    <div id='method' className='flex flex-col gap-2 border-[1px] border-black/20 rounded-[5px] p-3'>
                        <div className='flex gap-3 items-center mx-auto sm:mx-0'>
                            <MdOutlineLocalShipping size={"20px"} color='purple' />
                            <p className='text-md'>Shipping method</p>
                        </div>
                        <div className='flex flex-col'>
                            <p>UPS economy</p>
                        </div>
                    </div>
                    <div id='payment' className='flex flex-col gap-2 border-[1px] border-black/20 rounded-[5px] p-3'>
                        <div className='flex gap-3 items-center mx-auto sm:mx-0'>
                            <FiCreditCard size={"20px"} color='blue' />
                            <p className='text-md'>Payment</p>
                        </div>
                        <div className='flex flex-col'>
                            <p>{`Status: ${data.paymentStatus}`}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            : // Loading screen:
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
                <p className="mt-4 text-lg font-medium">
                    Processing your order...
                </p>
                <p className="mt-1 text-sm text-gray-500">
                    Please wait while we confirm your payment.
                </p>
            </div>
    )
}

export default Orderconfirmation