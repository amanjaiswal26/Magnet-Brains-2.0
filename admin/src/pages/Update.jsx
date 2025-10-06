import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const Update = ({ token }) => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProduct, setIsLoadingProduct] = useState(true);

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubcategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const [existingImages, setExistingImages] = useState([]);

  // Fetch product data
  const fetchProduct = async () => {
    try {
      setIsLoadingProduct(true);
      const response = await axios.get(`${backendUrl}/api/product/get/${productId}`, {
        headers: { token },
      });

      if (response.data.success) {
        const product = response.data.product;
        setName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setCategory(product.category);
        setSubcategory(product.subCategory);
        setBestseller(product.bestseller);
        setSizes(product.sizes || []);
        setExistingImages(product.image || []);
      } else {
        toast.error(response.data.message);
        navigate("/list");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch product");
      navigate("/list");
    } finally {
      setIsLoadingProduct(false);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId, token]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      
      // Add new images if selected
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

      const response = await axios.put(
        `${backendUrl}/api/product/update/${productId}`,
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/list");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingProduct) {
    return (
      <main className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-center items-center py-12">
          <div className="flex flex-col items-center gap-4">
            <svg className="animate-spin h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600">Loading product details...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Update Product</h1>
        <p className="text-gray-600">Edit the product details below</p>
      </div>

      <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-6">
        <div className="w-full">
          <label className="block mb-3 font-medium text-gray-700">Product Images</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => (
              <label key={num} htmlFor={`image${num}`} className="cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors">
                  <img
                    className="w-full h-24 object-cover rounded"
                    src={
                      eval(`image${num}`)
                        ? URL.createObjectURL(eval(`image${num}`))
                        : existingImages[num - 1] || assets.upload_area
                    }
                    alt={`upload area ${num}`}
                  />
                  <p className="text-xs text-center mt-2 text-gray-500">Image {num}</p>
                </div>
                <input
                  onChange={(e) => eval(`setImage${num}(e.target.files[0])`)}
                  type="file"
                  id={`image${num}`}
                  hidden
                  accept="image/*"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="w-full">
          <label className="block mb-2 font-medium text-gray-700">Product Name</label>
          <input
            name="name"
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full max-w-[500px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            type="text"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="w-full">
          <label className="block mb-2 font-medium text-gray-700">Product Description</label>
          <textarea
            name="description"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="w-full max-w-[500px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
            rows="4"
            placeholder="Write product description"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div>
            <label className="block mb-2 font-medium text-gray-700">Product Category</label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              name="category"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div>
            <label className="block mb-2 font-medium text-gray-700">Product SubCategory</label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              name="subCategory"
              onChange={(e) => setSubcategory(e.target.value)}
              value={subCategory}
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
          <div>
            <label className="block mb-2 font-medium text-gray-700">Product Price (₹)</label>
            <input
              name="price"
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              type="number"
              placeholder="Enter price"
              required
            />
          </div>
        </div>

        <div className="w-full">
          <label className="block mb-3 font-medium text-gray-700">Product Sizes</label>
          <div className="flex gap-3 flex-wrap">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <div
                key={size}
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
                  )
                }
                className="cursor-pointer"
              >
                <span
                  className={`px-4 py-2 rounded-lg border-2 transition-all ${
                    sizes.includes(size)
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-300"
                  }`}
                >
                  {size}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <input
            name="bestseller"
            type="checkbox"
            id="bestseller"
            checked={bestseller}
            onChange={() => setBestseller((prev) => !prev)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="bestseller" className="text-gray-700 font-medium">
            Add to bestseller
          </label>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white transform hover:scale-105 shadow-lg"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </div>
            ) : (
              "Update Product"
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate("/list")}
            className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
};

export default Update;
