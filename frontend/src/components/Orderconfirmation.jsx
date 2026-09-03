import React from 'react'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiCreditCard } from "react-icons/fi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";

function Orderconfirmation() {

    const data = {
        "totalAmount": 244,
        "address": {
            "country": "ID",
            "city": "Kuta",
            "state": "Bali",
            "postal_code": "80361",
            "line2": null,
            "line1": "Bali Hostel"
        },
        "orderId": "0fecebba-4241-4b05-8f8e-bb4bde05c705",
        "name": "Ronaldo Lugones",
        "items": [
            {
                "name": "Classic Black Hooded Sweatshirt",
                "quantity": 1,
                "price": 79
            },
            {
                "name": "Classic Comfort Drawstring Joggers",
                "quantity": 1,
                "price": 79
            },
            {
                "name": "Classic Blue Baseball Cap",
                "quantity": 1,
                "price": 86
            }
        ],
        "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1",
        "email": "test@gmail.com",
        "paymentStatus": "paid",
        "status": "complete"
    }

    return (
        <div className='flex justify-center w-full'>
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
    )
}

export default Orderconfirmation