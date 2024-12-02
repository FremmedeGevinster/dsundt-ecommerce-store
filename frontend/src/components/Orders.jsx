import React, { useContext, useEffect, useState } from 'react'
import { DBContext } from '../context/DataBaseContext';
import { UserContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Orders() {

  const DBCon = useContext(DBContext);
  const UserCon = useContext(UserContext);
  const CartCon = useContext(CartContext);
  const { user } = UserCon
  const { fetchOrders } = DBCon
  const { resetCart } = CartCon

  const [orders, setOrders] = useState({ "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5": { "totalAmount": 244, "address": { "country": "ID", "city": "test", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "test" }, "orderId": "88221c8a-d0b8-4c4a-ad7a-fe0095e4acb5", "name": "test", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@test.com", "paymentStatus": "paid", "status": "complete" }, "0fecebba-4241-4b05-8f8e-bb4bde05c705": { "totalAmount": 244, "address": { "country": "ID", "city": "Kuta", "state": "Bali", "postal_code": "80361", "line2": null, "line1": "Bali Hostel" }, "orderId": "0fecebba-4241-4b05-8f8e-bb4bde05c705", "name": "Ronaldo Lugones", "items": [{ "name": "Classic Black Hooded Sweatshirt", "quantity": 1, "price": 79 }, { "name": "Classic Comfort Drawstring Joggers", "quantity": 1, "price": 79 }, { "name": "Classic Blue Baseball Cap", "quantity": 1, "price": 86 }], "userId": "4gn5uFMGLhOg0E9PWsfP4xqT7vw1", "email": "test@gmail.com", "paymentStatus": "paid", "status": "complete" } })

  const getOrders = async () => {
    const data = await fetchOrders(); // {ORDERID: {ORDER}, ORDERID2: {ORDER2}}
    if (user && data) {
      setOrders(data);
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

  /* useEffect(() => {
    if (user) {
      const data = getOrders();
      setOrders(data);
    }
  }, [user]) */

  return (
    <div>
      <button onClick={() => getOrders()} className='bg-black text-white border-2 px-4 py-2'>Fetch Orders</button>
      <h1>
        These are your orders:
      </h1>
      <div>
        {Object.keys(orders).map((key, number) => {
          return (
            <>
              <h2 className='mt-2 text-[20px]'>{orders[key].orderId}</h2>
              {orders[key].items.map((item, index) => {
                return <h1 key={index}>{item.name}</h1>
              })
              }
            </>
          )
        })}

      </div>
    </div>
  )
}

export default Orders