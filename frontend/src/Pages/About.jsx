import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <main>
      <div className='text-2xl text-center mt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img
          className='w-full md:max-w-[450px]'
          src={assets.about_img}
          alt='about image'
        />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            {" "}
            BuyBuddy is a full-stack e-commerce with latest collection of clothes.
            It allows users to browse products, manage carts, place orders, and make secure payments using Stripe.
           
          </p>
          <p>
            {" "}
            BuyBuddy will always be your Buddy for shopping!!
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            BuyBuddy mission is to provide Branded and local Clothes for all price range.
          </p>
        </div>

        </div>
        
        <div className='text-4xl py-4'>
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </div>
        <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p>
              Assured High Quality of Clothes with return policy.
            </p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p>
               Return and Exchange are available for all the product. Verifed Seller and Buyer.
            </p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p>
             24x7 Customer Support,
             Return and Exchange Available.
            </p>
          </div>
      </div>
          <NewsletterBox/>
    </main>
  );
};

export default About;
