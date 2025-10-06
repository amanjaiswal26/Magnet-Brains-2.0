import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import toast from "react-hot-toast";

const PlaceOrder = () => {
  const { navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);
  const [method, setMethod] = useState("cod");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      let orderItems = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find((product) => product._id === items));

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }
      
      let orderData = {
        items: orderItems,
        address: formData,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        //api for COD
        case "cod":
          const res = await axios.post(backendUrl+ "/api/order/place", orderData, {headers: { token }});
          
          if (res.data.success) {
            setCartItems({});
            navigate("/thank-you");
          } else {
            toast.error(res.data.message);
          }
          break;
        case 'stripe':
          const stripe = await axios.post(backendUrl + "/api/order/stripe", orderData, {headers: { token },});
          if (stripe.data.success) {
            const { session_url } = stripe.data
            window.location.replace(session_url)
          } else {
            toast.error(stripe.data.message)
          }
          break
        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-800 mb-2'>Checkout</h1>
        <p className='text-gray-600'>Complete your order by providing delivery information</p>
      </div>
      
      <form onSubmit={onSubmitHandler}
        className='flex flex-col lg:flex-row justify-between gap-8'>
        {/* -------------Left side ---------- */}
        <div className='flex flex-col gap-6 w-full lg:max-w-[500px]'>
          <div className='bg-white rounded-lg shadow-sm p-6 border border-gray-200'>
            <div className='text-xl sm:text-2xl mb-6'>
              <Title text1={"DELIVERY"} text2={"INFORMATION"} />
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>First Name</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='firstName'
                  value={formData.firstName}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='text'
                  placeholder='Enter first name'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Last Name</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='lastName'
                  value={formData.lastName}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='text'
                  placeholder='Enter last name'
                />
              </div>
            </div>
            
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Email Address</label>
              <input
                required
                onChange={onChangeHandler}
                name='email'
                value={formData.email}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                type='email'
                placeholder='Enter your email'
              />
            </div>
            
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Street Address</label>
              <input
                required
                onChange={onChangeHandler}
                name='street'
                value={formData.street}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                type='text'
                placeholder='Enter street address'
              />
            </div>
            
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>City</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='city'
                  value={formData.city}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='text'
                  placeholder='Enter city'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>State</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='state'
                  value={formData.state}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='text'
                  placeholder='Enter state'
                />
              </div>
            </div>
            
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Zip Code</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='zipcode'
                  value={formData.zipcode}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='number'
                  placeholder='Enter zip code'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Country</label>
                <input
                  required
                  onChange={onChangeHandler}
                  name='country'
                  value={formData.country}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                  type='text'
                  placeholder='Enter country'
                />
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Phone Number</label>
              <input
                required
                onChange={onChangeHandler}
                name='phone'
                value={formData.phone}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
                type='number'
                placeholder='Enter phone number'
              />
            </div>
          </div>
      </div>

        {/* ------- place order right side------- */}
        <div className='w-full lg:max-w-[400px]'>
          <div className='bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-6'>
            <CartTotal />
          </div>

          <div className='bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-6'>
            <div className='mb-6'>
              <Title text1={"PAYMENT"} text2={"METHOD"} />
            </div>
            <div className='space-y-3'>
              <div
                onClick={() => setMethod("stripe")}
                className={`flex items-center gap-3 border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  method === "stripe" 
                    ? "border-blue-500 bg-blue-50" 
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${
                    method === "stripe" 
                      ? "border-blue-500 bg-blue-500" 
                      : "border-gray-300"
                  }`}
                >
                  {method === "stripe" && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <img
                  className='h-6'
                  src={assets.stripe_logo}
                  alt='stripe logo'
                />
                <span className='text-sm font-medium text-gray-700'>Credit/Debit Card</span>
              </div>

              <div
                onClick={() => setMethod("cod")}
                className={`flex items-center gap-3 border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  method === "cod" 
                    ? "border-blue-500 bg-blue-50" 
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${
                    method === "cod" 
                      ? "border-blue-500 bg-blue-500" 
                      : "border-gray-300"
                  }`}
                >
                  {method === "cod" && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <div className='flex items-center gap-2'>
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className='text-sm font-medium text-gray-700'>Cash on Delivery</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className={`w-full py-4 text-sm font-medium rounded-lg transition-all duration-200 ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-black hover:bg-gray-800 text-white transform hover:scale-105 shadow-lg'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Order...
              </div>
            ) : (
              'PLACE ORDER'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlaceOrder;
