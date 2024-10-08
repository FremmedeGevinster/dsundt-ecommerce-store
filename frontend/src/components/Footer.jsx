import React, { useState } from 'react'

function Footer() {

    const [contact, setContact] = useState(false);
    const [info, setInfo] = useState(false);
    const [news, setNews] = useState(false);

    return (
        <div>
            <div className='border-t-[1px] border-black w-full px-4 md:px-10 flex flex-col py-10'>
                <div className="content flex flex-col md:flex-row gap-6 md:gap-0 md:justify-between max-w-[1200px] w-full mx-auto">
                    <div className="contact w-full flex flex-col gap-2 md:items-start">
                        <div className='hover:pointer-cursor md:border-0 border-t-[1px] py-6 px-2 md:p-0 border-b-[1px] border-black' onClick={() => setContact(!contact)}>
                            <h2 className={`text-[20px] flex justify-between`}>
                                <p className=''>Contact Us</p>
                                {contact ? <p className='md:hidden h-full'>-</p> : <p className='md:hidden'>+</p>}
                            </h2>
                            <div className={`md:block ${contact ? "block mt-2" : "hidden"}`}>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-[14px] text-pmGray]'>For any enquiries contact us at:</p>
                                    <p className='text-[14px] text-[rgb(86,86,86)]'>testmail@gmail.com</p>
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-[14px] text-pmGray]'>Give us a call: (8-16) Mon-Fri</p>
                                    <p className='text-[14px] text-pmGray]'>+47 123 45 678</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="customerInfo w-full flex flex-col gap-2 md:items-start">
                        <div onClick={() => setInfo(!info)} className='hover:pointer-cursor md:border-0 border-t-[1px] py-6 px-2 md:p-0 border-b-[1px] border-black'>
                            <h2 className={`text-[20px] flex justify-between`}>
                                <p className=''>Customer Information</p>
                                {info ? <p className='md:hidden h-full'>-</p> : <p className='md:hidden'>+</p>}
                            </h2>
                            <div className={`md:block ${info ? "block mt-2" : "hidden"}`}>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray]'>Customer Service</p>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray]'>Return policy</p>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray]'>Shipping</p>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray]'>Size Guide</p>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray'>Privacy</p>
                                <p className='text-[14px] hover:cursor-pointer text-pmGray'>Terms and conditions</p>
                            </div>

                        </div>
                    </div>
                    <div className="newsLetter w-full flex flex-col gap-2 md:items-start">
                        <div onClick={() => setNews(!news)} className='hover:pointer-cursor md:border-0 border-t-[1px] py-6 px-2 md:p-0 border-b-[1px] border-black'>
                            <h2 className={`text-[20px] flex justify-between`}>
                                <p className=''>Newsletter</p>
                                {news ? <p className='md:hidden h-full'>-</p> : <p className='md:hidden'>+</p>}
                            </h2>
                            <div className={`md:block gap-4 ${news ? "flex flex-col max-w-[300px] mt-2" : "hidden"}`}>
                                <p className='text-[14px] text-pmGray]'>Subscribe to receive updates on new collections and products</p>
                                <button className='h-[45px] border-[1px] border-pmGray w-full rounded-[4px] text-pmGray] text-[14px] text-left px-2 max-w-[300px] md:max-w-[450px]'>Enter your email</button>
                                <button className='h-[45px] bg-black text-white text-[14px] w-full rounded-[4px] max-w-[300px] md:max-w-[450px]'>Subscribe</button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div className="bottomSection flex items-center justify-center w-full h-[80px] bg-black">
                <p className='text-[12px] text-white opacity-[70%]'>© 2024 DSundt Store. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer