import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Login = ({setToken}) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e) => {
    try {
        e.preventDefault();
        const response = await axios.post(backendUrl + "/api/user/admin",{email,password});
        
      if (response.data.success) {
        setToken(response.data.token)
      } else {
        toast.error("Admin login failed");
        console.log("Error");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center w-full bg-gradient-to-br from-blue-50 to-indigo-100'>
      <div className='bg-white shadow-xl rounded-xl px-8 py-8 max-w-md w-full mx-4'>
        <div className='text-center mb-6'>
          <h1 className='text-3xl font-bold text-gray-800 mb-2'>Admin Panel</h1>
          <p className='text-gray-600'>Sign in to manage your store</p>
        </div>
        <form onSubmit={onSubmitHandler}>
          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Email Address
            </label>
            <input
              onChange={(e) => setEmail(e.target.value )}
              value={email}
              className='rounded-lg w-full px-4 py-3 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
              type='email'
              placeholder='admin@example.com'
              required
            />
          </div>
          <div className='mb-6'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Password</label>
            <input
            value={password}
              onChange={(e) => setPassword(e.target.value )}
              className='rounded-lg w-full px-4 py-3 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
              type='password'
              placeholder='Enter your password'
              required
            />
          </div>
          <button
            className='w-full py-3 px-4 rounded-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg transform hover:scale-105 transition-all duration-200 font-medium'
            type='submit'
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
