import React from "react";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <header className='bg-white shadow-sm border-b border-gray-200 py-4 px-6'>
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <img className='w-11 h-11' src={assets.newlogo} alt='logo' />
          <h1 className='text-xl font-bold text-gray-800'>Admin Dashboard</h1>
        </div>
        <button onClick={() => setToken("")}
          className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2'
        >
          <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
          </svg>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
