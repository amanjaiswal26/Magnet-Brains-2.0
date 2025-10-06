import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import toast from "react-hot-toast";

const Orders = () => {
  const { backendUrl, currency, token } = useContext(ShopContext);
  const [orderData, setorderData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAllOrdersData = async () => {
    try {
      setIsLoading(true);
      if (!token) {
        return null;
      }

      const res = await axios.post(backendUrl + "/api/order/userorders",{}, {headers: { token }});
      
      
      if (res.data.success) {
        let allOrderItems = [];
        res.data.orders.map((order) => {
          order.items.map((item) => {
            if (typeof item === "object") {
              item["status"] = order.status;
              item["payment"] = order.payment;
              item["paymentMethod"] = order.paymentMethod;
              item["date"] = order.date;
              allOrderItems.push(item);
            } else {
              console.warn("Item is not an object:",);
            }
          });
        });

        setorderData(allOrderItems.reverse());
      } else {
        toast.error("Somthing went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllOrdersData();
  }, [token]);

  if (isLoading) {
    return (
      <main className='border-t pt-16'>
        <div className='text-2xl mb-8'>
          <Title text1={"MY"} text2={"ORDERS"} />
        </div>
        <div className="flex justify-center items-center py-12">
          <div className="flex flex-col items-center gap-4">
            <svg className="animate-spin h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600">Loading your orders...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className='border-t pt-16'>
      <div className='text-2xl mb-8'>
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div className="space-y-4">
        {orderData.length > 0 ? (
          orderData.map((item, i) => (
            <div key={i} className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow'>
              <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
                <div className='flex items-start gap-6'>
                  <img className='w-20 h-20 object-cover rounded-lg' src={item.image[0]} alt='product' />
                  <div className='flex-1'>
                    <h3 className='text-lg font-semibold text-gray-800 mb-2'>{item.name}</h3>
                    <div className='flex items-center gap-4 text-sm text-gray-600 mb-2'>
                      <span className='font-medium'>{item.price}{currency}</span>
                      <span>Qty: {item.quantity}</span>
                      <span>Size: {item.size}</span>
                    </div>
                    <div className='text-sm text-gray-500 space-y-1'>
                      <p>
                        Date: <span className='text-gray-700'>{new Date(item.date).toDateString()}</span>
                      </p>
                      <p>
                        Payment: <span className='text-gray-700'>{item.paymentMethod}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className='flex flex-col md:items-end gap-3'>
                  <div className='flex items-center gap-2'>
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'Delivered' ? 'bg-green-500' : 
                      item.status === 'Shipped' || item.status === 'Out for delivery' ? 'bg-blue-500' : 
                      'bg-yellow-500'
                    }`}></div>
                    <span className='text-sm font-medium text-gray-700'>{item.status}</span>
                  </div>
                  <button 
                    onClick={getAllOrdersData} 
                    className='bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200'
                  >
                    Refresh Status
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">No orders yet</p>
            <p className="text-gray-400 text-sm">Your orders will appear here</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;
