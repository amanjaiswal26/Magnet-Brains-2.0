import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  return (
    <aside className='w-64 min-h-screen bg-white border-r border-gray-200 shadow-sm'>
      <div className='flex flex-col gap-2 p-4'>
        <NavLink
          to='/add'
          className={({ isActive }) => 
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive 
                ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`
          }
        >
          <img className='w-5 h-5' src={assets.add_icon} alt='add icon' />
          <span className='font-medium'>Add Product</span>
        </NavLink>

        <NavLink
          to='/list'
          className={({ isActive }) => 
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive 
                ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`
          }
        >
          <img className='w-5 h-5' src={assets.add_icon} alt='list icon' />
          <span className='font-medium'>List Products</span>
        </NavLink>

        <NavLink
          to='/orders'
          className={({ isActive }) => 
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive 
                ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`
          }
        >
          <img className='w-5 h-5' src={assets.order_icon} alt='orders icon' />
          <span className='font-medium'>Orders</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
