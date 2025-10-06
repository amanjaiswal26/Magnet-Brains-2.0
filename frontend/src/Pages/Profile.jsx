import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const Profile = () => {
  const { backendUrl, token, navigate } = useContext(ShopContext);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await axios.get(backendUrl + "/api/user/me", { headers: { token } });
      if (res.data.success) {
        setUser(res.data.user);
      } else {
        toast.error(res.data.message || "Unable to load profile");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [token]);

  if (isLoading) {
    return (
      <div className='py-10'>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className='py-10'>
        <p>Profile not available.</p>
      </div>
    );
  }

  return (
    <main className='py-10'>
      <div className='max-w-xl mx-auto border p-6 text-gray-700'>
        <h1 className='text-2xl mb-4'>My Profile</h1>
        <div className='space-y-3'>
          <div>
            <span className='font-semibold'>Name: </span>
            <span>{user.name}</span>
          </div>
          <div>
            <span className='font-semibold'>Email: </span>
            <span>{user.email}</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;


