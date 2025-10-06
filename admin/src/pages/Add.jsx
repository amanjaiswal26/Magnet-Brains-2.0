import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";


const Add = ({ token }) => {
  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("Men")
  const [subCategory, setSubcategory] = useState("Topwear")
  const [bestseller, setBestseller] = useState(false)
  const [sizes, setSizes] = useState([])

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      const response = await axios.post(backendUrl + "/api/product/add", formData, { headers: { token } })
      if (response.data.success) {
        toast.success(response.data.message)
        setName('')
        setDescription('')
        setCategory('')
        setSubcategory('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
      }
      else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  };
  return (
    <main className='bg-white rounded-lg shadow-sm p-6'>
      <div className='mb-6'>
        <h1 className='text-2xl font-bold text-gray-800 mb-2'>Add New Product</h1>
        <p className='text-gray-600'>Fill in the details to add a new product to your store</p>
      </div>
      
      <form onSubmit={onSubmitHandler}
        className='flex flex-col w-full items-start gap-6'>
        <div className='w-full'>
          <label className='block mb-3 font-medium text-gray-700'>Upload Images</label>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            <label htmlFor="image1" className='cursor-pointer'>
              <div className='border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors'>
                <img className='w-full h-24 object-cover rounded' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt='upload area' />
                <p className='text-xs text-center mt-2 text-gray-500'>Image 1</p>
              </div>
              <input
                onChange={(e) => setImage1(e.target.files[0])}
                type='file'
                id="image1"
                hidden
                accept='image/*'
              />
            </label>
            <label htmlFor="image2" className='cursor-pointer'>
              <div className='border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors'>
                <img className='w-full h-24 object-cover rounded' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt='upload area' />
                <p className='text-xs text-center mt-2 text-gray-500'>Image 2</p>
              </div>
              <input
                onChange={(e) => setImage2(e.target.files[0])}
                type='file'
                id="image2"
                hidden
                accept='image/*'
              />
            </label>
            <label htmlFor="image3" className='cursor-pointer'>
              <div className='border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors'>
                <img className='w-full h-24 object-cover rounded' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt='upload area' />
                <p className='text-xs text-center mt-2 text-gray-500'>Image 3</p>
              </div>
              <input
                onChange={(e) => setImage3(e.target.files[0])}
                type='file'
                id="image3"
                hidden
                accept='image/*'
              />
            </label>
            <label htmlFor="image4" className='cursor-pointer'>
              <div className='border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors'>
                <img className='w-full h-24 object-cover rounded' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt='upload area' />
                <p className='text-xs text-center mt-2 text-gray-500'>Image 4</p>
              </div>
              <input
                onChange={(e) => setImage4(e.target.files[0])}
                type='file'
                id="image4"
                hidden
                accept='image/*'
              />
            </label>
          </div>
        </div>

        {/* ----input fields------ */}

        <div className='w-full'>
          <label className='block mb-2 font-medium text-gray-700'>Product Name</label>
          <input
            name='name'
            onChange={(e) => setName(e.target.value)}
            value={name}
            className='w-full max-w-[500px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
            type='text'
            placeholder='Enter product name'
            required
          />
        </div>
        <div className='w-full'>
          <label className='block mb-2 font-medium text-gray-700'>Product Description</label>
          <textarea
            name='description'
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className='w-full max-w-[500px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none'
            rows='4'
            placeholder='Write product description'
            required
          />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 w-full'>
          <div>
            <label className='block mb-2 font-medium text-gray-700'>Product Category</label>
            <select className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
              name='category'
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value='Men'>Men</option>
              <option value='Women'>Women</option>
              <option value='Kids'>Kids</option>
            </select>
          </div>
          <div>
            <label className='block mb-2 font-medium text-gray-700'>Product SubCategory</label>
            <select className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
              name='subCategory'
              onChange={(e) => setSubcategory(e.target.value)}
            >
              <option value='Topwear'>Topwear</option>
              <option value='Bottomwear'>Bottomwear</option>
              <option value='Winterwear'>Winterwear</option>
            </select>
          </div>

          <div>
            <label className='block mb-2 font-medium text-gray-700'>Product Price (₹)</label>
            <input
              name='price'
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
              type='number'
              placeholder='Enter price'
              required
            />
          </div>
        </div>

        <div className='w-full'>
          <label className='block mb-3 font-medium text-gray-700'>Product Sizes</label>
          <div className='flex gap-3 flex-wrap'>
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <div 
                key={size}
                onClick={() =>
                  setSizes(prev =>
                    prev.includes(size) ? prev.filter(item => item !== size) : [...prev, size]
                  )}
                className='cursor-pointer'
              >
                <span className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  sizes.includes(size) 
                    ? "bg-blue-500 text-white border-blue-500" 
                    : "bg-white text-gray-700 border-gray-300 hover:border-blue-300"
                }`}>
                  {size}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className='flex items-center gap-3 mt-2'>
          <input
            name='bestseller'
            type='checkbox'
            id='bestseller'
            checked={bestseller}
            onChange={() => setBestseller(prev => !prev)}
            className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500'
          />
          <label htmlFor='bestseller' className='text-gray-700 font-medium'>Add to bestseller</label>
        </div>

        <button type='submit'
          className='bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg'>
          Add Product
        </button>
      </form>
    </main>
  );
};

export default Add;
