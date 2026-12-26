import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { FiChevronDown, FiPackage } from "react-icons/fi";

// Formats a number as a price, e.g. 59 -> "$59.00"
const formatPrice = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount) || 0);

// Formats a saved date, e.g. "2026-12-26T14:03:00.000Z" -> "Dec 26, 2026"
const formatDate = (isoDate) =>
  isoDate ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(isoDate)) : null;

function Orders() {
  const { fetchOrders, products } = useContext(DBContext);
  const { user } = useContext(UserContext);
  const { resetCart } = useContext(CartContext);

  const [orders, setOrders] = useState({});        // { ORDERID: {ORDER}, ORDERID2: {ORDER2} }
  const [loading, setLoading] = useState(true);
  const [openOrders, setOpenOrders] = useState({}); // which orders are expanded

  const toggleOrder = (orderKey) => {
    setOpenOrders((prev) => ({ ...prev, [orderKey]: !prev[orderKey] }));
  };

  // Clear the cart when arriving here with a query in the URL (after checkout)
  useEffect(() => {
    if (window.location.search.split("?")[1]) {
      if (user) {
        localStorage.setItem(`cart ${user.uid}`, JSON.stringify([]));
      }
      resetCart();
    }
  }, [user]);

  // Fetch the user's orders once Firebase has restored the user
  useEffect(() => {
    if (!user) return;

    const getOrders = async () => {
      setLoading(true);
      const data = await fetchOrders();
      if (data) {
        setOrders(typeof data === "string" ? JSON.parse(data) : data);
      }
      setLoading(false);
    };

    getOrders();
  }, [user]);

  // Finds the full product (image, current price) for an ordered item
  const findProduct = (name) => (products || []).find((product) => product?.title === name);

  const orderKeys = Object.keys(orders || {}).sort(
    (a, b) => new Date(orders[b]?.createdAt || 0) - new Date(orders[a]?.createdAt || 0)
  );
  return (
    <div className='mx-auto w-full max-w-[800px] px-4 py-10 sm:py-12'>

      {/* Header */}
      <div className='mb-8 flex items-baseline justify-between gap-4'>
        <h1 className='text-2xl font-semibold text-gray-900 sm:text-3xl'>Your orders</h1>
        {!loading && orderKeys.length > 0 && (
          <span className='text-sm text-gray-500'>
            {orderKeys.length} {orderKeys.length === 1 ? "order" : "orders"}
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className='flex flex-col items-center py-20'>
          <div className='h-10 w-10 animate-spin rounded-full border-[3px] border-gray-200 border-t-pmOran'></div>
          <p className='mt-4 text-sm text-gray-500'>Loading your orders...</p>
        </div>
      )}

      {/* No orders yet */}
      {!loading && orderKeys.length === 0 && (
        <div className='flex flex-col items-center rounded-xl bg-gray-50 px-6 py-16 text-center'>
          <FiPackage size={40} className='mb-4 text-gray-400' />
          <p className='font-medium text-gray-900'>You haven't placed any orders yet</p>
          <p className='mt-1 text-sm text-gray-500'>When you buy something, it will show up here.</p>
          <Link to="/categories" className='button mt-6'>Start shopping</Link>
        </div>
      )}

      {/* Order list */}
      {!loading && orderKeys.length > 0 && (
        <div className='flex flex-col gap-4'>
          {orderKeys.map((orderKey) => {
            const order = orders[orderKey];
            const items = order?.items || [];
            const isOpen = Boolean(openOrders[orderKey]);
            const itemCount = items.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);
            const total = order?.totalAmount ?? items.reduce((sum, item) => sum + item.price * item.quantity, 0);

            return (
              <div key={orderKey} className='overflow-hidden rounded-xl border border-gray-200 bg-white'>

                {/* Order summary row (click to expand) */}
                <button
                  type="button"
                  onClick={() => toggleOrder(orderKey)}
                  aria-expanded={isOpen}
                  className='flex w-full items-center justify-between gap-4 p-4 text-left transition-colors duration-200 hover:bg-gray-50 sm:p-5'
                >
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wider text-gray-400'>Order</p>
                    <p className='truncate font-medium text-gray-900'>#{order?.orderId || orderKey}</p>
                    <p className='mt-0.5 text-sm text-gray-500'>
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                      {order?.createdAt && ` · ${formatDate(order.createdAt)}`}
                    </p>
                  </div>
                  <div className='flex shrink-0 items-center gap-4'>
                    <p className='font-semibold text-gray-900'>{formatPrice(total)}</p>
                    <FiChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </div>
                </button>

                {/* Items in the order */}
                {isOpen && (
                  <ul className='divide-y divide-gray-100 border-t border-gray-100'>
                    {items.map((item, index) => {
                      const current = findProduct(item?.name);
                      const wasSale = current && item?.price !== current?.price; // Checks if there was a sale on the bought item
                      const productLink = current ? `/product/${current.id}` : null;

                      const image = (
                        <div className='h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-100 sm:h-20 sm:w-20'>
                          {current?.images?.[0] && (
                            <img alt={current.title} className='h-full w-full object-cover' src={current.images[0]} />
                          )}
                        </div>
                      );

                      return (
                        <li key={`${item?.name}-${index}`} className='flex items-center gap-4 p-4 sm:px-5'>
                          {productLink ? <Link to={productLink}>{image}</Link> : image}

                          <div className='min-w-0 flex-1'>
                            {productLink ? (
                              <Link to={productLink} className='line-clamp-2 text-sm font-medium text-gray-900 transition-colors duration-200 hover:text-pmOran'>
                                {current?.title || item?.name}
                              </Link>
                            ) : (
                              <p className='line-clamp-2 text-sm font-medium text-gray-900'>{item?.name}</p>
                            )}
                            <p className='mt-0.5 text-xs text-gray-500'>
                              Qty {item?.quantity} × {formatPrice(item?.price)}
                            </p>
                          </div>

                          <div className='shrink-0 text-right'>
                            {wasSale && (
                              <p className='text-xs text-gray-400 line-through'>
                                {formatPrice(current.price * item.quantity)}
                              </p>
                            )}
                            <p className='text-sm font-medium text-pmOran'>
                              {formatPrice(item?.price * item?.quantity)}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  )
}

export default Orders