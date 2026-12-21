import React, { useContext, useEffect, useState } from 'react'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Orders() {

  const DBCon = useContext(DBContext);
  const UserCon = useContext(UserContext);
  const CartCon = useContext(CartContext);
  const { user } = UserCon
  const { fetchOrders, products } = DBCon
  const { resetCart } = CartCon

  const [orders, setOrders] = useState({});
  //const [orders, setOrders] = useState({ "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5": { "totalAmount": 244, "address": { "country": "ID", "city": "test", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "test" }, "orderId": "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5", "name": "test", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@test.com", "paymentStatus": "paid", "status": "complete" }, "0fecebba-4241-4b05-8f8e-bb4bde05c705": { "totalAmount": 244, "address": { "country": "ID", "city": "Kuta", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "Bali Hostel" }, "orderId": "0fecebba-4241-4b05-8f8e-bb4bde05c705", "name": "Ronaldo Lugones", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@gmail.com", "paymentStatus": "paid", "status": "complete" } })
  //const [orders, setOrders] = useState({ "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5": { "totalAmount": 244, "address": { "country": "ID", "city": "test", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "test" }, "orderId": "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5", "name": "test", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@test.com", "paymentStatus": "paid", "status": "complete" }, "0fecebba-4241-4b05-8f8e-bb4bde05c705": { "totalAmount": 244, "address": { "country": "ID", "city": "Kuta", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "Bali Hostel" }, "orderId": "0fecebba-4241-4b05-8f8e-bb4bde05c705", "name": "Ronaldo Lugones", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@gmail.com", "paymentStatus": "paid", "status": "complete" }, "9d4d79c4-4ef0-4633-8a3a-e45cffbbfa34": { "totalAmount": 118, "address": { "country": "NO", "city": "Oslo", "state": null, "postal_code": "0380", "line2": null, "line1": "Silurveien 21" }, "orderId": "9d4d79c4-4ef0-4633-8a3a-e45cffbbfa34", "name": "Davido Monrado", "items": [{ "name": "Sleek Wireless Computer Mouse", "quantity": 1, "price": 10 }, { "name": "Stylish Red & Silver Over-Ear Headphones", "quantity": 1, "price": 39 }, { "name": "Sleek White & Orange Wireless Gaming Controller", "quantity": 1, "price": 69 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "DavidoMonrado@gmail.com", "paymentStatus": "paid", "status": "complete" } })
  const [active, setActive] = useState({ "0": false })

  const toggleDropdown = (key) => {
    setActive((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  const getOrders = async () => {
    const data = await fetchOrders(); // {ORDERID: {ORDER}, ORDERID2: {ORDER2}}
    if (user && data) {
      const parsedData = JSON.parse(data);
      setOrders(parsedData);
    }
    return data;
  }

  useEffect(() => {
    if (window.location.search.split("?")[1]) { // if clear query, remove cart of user
      if (user) {
        localStorage.setItem(`cart ${user.uid}`, []);
      }
      resetCart();
    }
  }, [user])

  useEffect(() => { // Update localstorage on updated orderlist
    if (user && orders) {
      const localOrders = JSON.parse(localStorage.getItem(`orders ${user.uid}`)) || {};
      if (Object.keys(orders).length > Object.keys(localOrders).length) {
        localStorage.setItem(`orders ${user.uid}`, JSON.stringify(orders));
      }
    }
  }, [user, orders])


  useEffect(() => { // Fetch localstorage for orders
    if (user) {
      const localOrders = JSON.parse(localStorage.getItem(`orders ${user.uid}`)) || {};
      if (Object.keys(orders || {}).length < Object.keys(localOrders).length) {
        setOrders(localOrders);
      }
    }
  }, [user]);

  // useEffect(() => {
  //   if (user) {
  //     const data = getOrders();
  //     setOrders(data);
  //   }
  // }, [user])

  return (
    <div className='w-full max-w-[1200px] mx-auto'>
      <button onClick={() => getOrders()} className='bg-black text-white border-2 px-4 py-2'>Fetch Orders</button>
      <h1 className='flex justify-center font-[450] text-[28px] mb-4'>{`Your orders (${Object.keys(orders).length})`}</h1>
      <div className='first:bg-black'>
        {Object.keys(orders).map((key, number) => {
          return (
            <div key={number} className=' border-t-[1px] border-black select-none'>
              <div onClick={() => toggleDropdown(number)} className='flex items-center justify-between px-6 hover:cursor-pointer py-6 max-w-[1200px]'>
                <h2 className='mt-2 text-[20px]'>{orders[key].orderId}</h2>
                {active[number] ? <h2>-</h2> : <h2>+</h2>}
              </div>
              {orders[key].items.map((item, index) => {
                let current;
                products.map(product => {
                  if (product?.title === item?.name) {
                    current = product;
                  }
                  return;
                });
                const wasSale = item?.price !== current?.price; // Checks if there was a sale on bought item.
                return (
                  <div key={index} className={`${active[number] ? "" : "hidden"} ${index === 0 ? "border-t-[1px] border-black" : ""} px-6 md:px-12`}>
                    <div className='flex flex-row py-6 items-center max-w-[1250px] w-full '>
                      <div className='md:h-[200px] md:w-[200px] w-[150px] h-[150px] rounded-[5px]'>
                        <img alt={`${current?.title}`} className='rounded-[5px]' src={current?.images[0]} />
                      </div>
                      <div className='flex flex-col md:flex-row md:justify-between md:gap-12 gap-3'>
                        <div className='flex flex-col ml-4 md:w-[225px] md:my-auto gap-1'>
                          <h1 className='w-[150px] md:w-[250px] text:text-[16px] font-[500] md:text-[22px]'>{current?.title}</h1>
                          <h1 className='text-[16px] text-[#565656] max-w-[100px]'>${current?.price}USD</h1>
                        </div>
                        <div className='md:flex-row flex flex-col md:gap-12 ml-4 md:ml-0'>
                          <h1 className='text-[18px] md:my-auto md:max-w-[86px]'>Quantity: {item?.quantity}</h1>
                          <div className='flex flex-row gap-3 text-[18px] md:my-auto items-center'>
                            <h1>Total:</h1>
                            <div className='flex flex-col gap-1'>
                              <h1 className={`${wasSale ? "line-through" : "text-[#D35400]"}`}> ${current?.price * item?.quantity}USD</h1>
                              {wasSale ? <h1 className={`text-[#D35400]`}>${item.price * item?.quantity} USD</h1> : ""}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orders