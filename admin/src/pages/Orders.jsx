import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl,currency} from "../App";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }

    try {
      const res = await axios.post(backendUrl +"/api/order/list",{}, {headers: { token }});
      
      if (res.data.success) {
        setOrders(res.data.orders.reverse());
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const handleStatus = async (e, orderId) => {
    try {
      const res = await axios.post(backendUrl + "/api/order/status",{ orderId, status: e.target.value },{ headers: { token } });

      if (res.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <main className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Management</h1>
        <p className="text-gray-600">Track and manage customer orders</p>
      </div>
      
      <div className="space-y-4">
        {orders.map((order, i) => (
          <div key={i} className='bg-gray-50 rounded-lg p-6 border border-gray-200'>
            <div className='flex items-start gap-4 mb-4'>
              <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center'>
                <img className='w-8 h-8' src={assets.parcel_icon} alt='parcel icon' />
              </div>
              <div className='flex-1'>
                <div className='flex flex-wrap gap-2 mb-3'>
                  {order.items.map((item, itemIndex) => (
                    <span key={itemIndex} className='bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium'>
                      {item.name} x {item.quantity} ({item.size})
                    </span>
                  ))}
                </div>
                <div className='bg-white rounded-lg p-4'>
                  <h3 className='font-semibold text-gray-800 mb-2'>
                    {order.address.firstName + " " + order.address.lastName}
                  </h3>
                  <div className='text-sm text-gray-600 space-y-1'>
                    <p>{order.address.street}</p>
                    <p>
                      {order.address.city}, {order.address.state}, {order.address.country} - {order.address.zipcode}
                    </p>
                    <p>Phone: {order.address.phone}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-4 gap-4 items-center'>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-gray-600'>Order Details</p>
                <p className='text-sm'>Items: {order.items.length}</p>
                <p className='text-sm'>Method: {order.paymentMethod}</p>
                <p className='text-sm'>Payment: <span className={order.payment ? 'text-green-600' : 'text-red-600'}>{order.payment ? "Done" : "Pending"}</span></p>
                <p className='text-sm'>Date: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              
              <div className='text-center'>
                <p className='text-2xl font-bold text-green-600'>{order.amount}{currency}</p>
              </div>
              
              <div className='md:col-span-2'>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Order Status</label>
                <select 
                  value={order.status}
                  onChange={(e) => handleStatus(e, order._id)}
                  className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                >
                  <option value='Order Placed'>Order Placed</option>
                  <option value='Packing'>Packing</option>
                  <option value='Shipped'>Shipped</option>
                  <option value='Out for delivery'>Out for delivery</option>
                  <option value='Delivered'>Delivered</option>
                </select>
              </div>
            </div>
          </div>
        ))}
        
        {orders.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">No orders yet</p>
            <p className="text-gray-400 text-sm">Orders will appear here when customers place them</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;
