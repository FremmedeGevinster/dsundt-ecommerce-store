import React, { useState } from 'react'
import { FiChevronDown, FiMail, FiPhone } from "react-icons/fi";

const infoLinks = [
    "Customer Service",
    "Return policy",
    "Shipping",
    "Size Guide",
    "Privacy",
    "Terms and conditions",
];

// One footer column. On mobile it's a collapsible section, on desktop it's always open.
function FooterSection({ title, open, onToggle, children }) {
    return (
        <div className='border-b border-gray-300/70 md:border-0'>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                className='flex w-full items-center justify-between py-5 text-left md:pointer-events-none md:pb-4 md:pt-0'
            >
                <h2 className='text-sm font-semibold uppercase tracking-wider text-gray-900'>{title}</h2>
                <FiChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform duration-200 md:hidden ${open ? "rotate-180" : ""}`}
                />
            </button>
            <div className={`${open ? "block" : "hidden"} pb-6 md:block md:pb-0`}>
                {children}
            </div>
        </div>
    );
}

function Footer() {

    const [contact, setContact] = useState(false);
    const [info, setInfo] = useState(false);
    const [news, setNews] = useState(false);

    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => { // Demo only: no email is actually sent anywhere
        e.preventDefault();
        if (!email) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className='mt-16 border-t border-gray-200 bg-gray-100'>
            <div className='mx-auto grid max-w-[1200px] grid-cols-1 px-4 py-6 md:grid-cols-3 md:gap-12 md:px-10 md:py-14'>

                <FooterSection title="Contact Us" open={contact} onToggle={() => setContact(!contact)}>
                    <div className='flex flex-col gap-4 text-sm text-gray-600'>
                        <p>For any enquiries contact us at:</p>
                        <a href="mailto:testmail@gmail.com" className='flex items-center gap-2 text-gray-900 transition-colors duration-200 hover:text-pmOran'>
                            <FiMail size={16} className='text-gray-400' />
                            testmail@gmail.com
                        </a>
                        <div>
                            <p>Give us a call: (8-16) Mon-Fri</p>
                            <a href="tel:+4712345678" className='mt-1 flex items-center gap-2 text-gray-900 transition-colors duration-200 hover:text-pmOran'>
                                <FiPhone size={16} className='text-gray-400' />
                                +47 123 45 678
                            </a>
                        </div>
                    </div>
                </FooterSection>

                <FooterSection title="Customer Information" open={info} onToggle={() => setInfo(!info)}>
                    <ul className='flex flex-col gap-2.5 text-sm'>
                        {infoLinks.map((link) => (
                            <li key={link}>
                                <span className='cursor-pointer text-gray-600 transition-colors duration-200 hover:text-pmOran'>
                                    {link}
                                </span>
                            </li>
                        ))}
                    </ul>
                </FooterSection>

                <FooterSection title="Newsletter" open={news} onToggle={() => setNews(!news)}>
                    <p className='mb-4 text-sm text-gray-600'>Subscribe to receive updates on new collections and products</p>
                    {subscribed ? (
                        <p className='rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700'>
                            Thanks for subscribing! (Demo store: no emails are sent.)
                        </p>
                    ) : (
                        <form onSubmit={handleSubscribe} className='flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row'>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                aria-label="Email address"
                                className='h-11 min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-pmOran focus:ring-2 focus:ring-pmOran/20'
                            />
                            <button type="submit" className='button h-11'>Subscribe</button>
                        </form>
                    )}
                </FooterSection>
            </div>

            <div className='w-full flex justify-center pb-8 text-gray-600'>
                <p>*All footer links are for display only*</p>
            </div>

            <div className='bg-gray-900'>
                <div className='mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-1 px-4 py-5 text-xs text-gray-400 sm:flex-row md:px-10'>
                    <p>© {new Date().getFullYear()} David online store</p>
                    <p className='tracking-wider'>TEST STORE - NOT REAL</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer