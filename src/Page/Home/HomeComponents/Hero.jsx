import React from 'react';
import { Link } from 'react-router-dom'; 
import { PiTelegramLogoDuotone } from "react-icons/pi";



function Hero() {
  return (
    <section className="mt-8  bg-[#F3EACD] rounded-4xl">
      
         <div className='flex justify-between items-center container mx-auto px-8 h-120'>
             <div className='pl-2 '>
             <h1 className="text-4xl font-bold text-[#253D4E] pt-30">Don't miss amazing <br/>
            grocery deals</h1>
          <p className=" text-2xl text-gray-400 py-9">Sign up for our daily newsletter</p>
         <div className=" flex  bg-white  h-14 w-90 justify-between items-center  rounded-4xl ">
            <div className='flex gap-2 items-center pl-2 '>
               <PiTelegramLogoDuotone />
            <input type="email" placeholder="Enter your email" />
              <button className="px-7 py-4 rounded-4xl bg-[#00D390] ">Subscribe</button>
        </div>
          
         </div>
          </div>
       
        <div className="  ">
          <img 
            src="src/assets/Image/download__2_-removebg-preview.png"
            alt=""
            className="h-120 "
          />
       
      </div>
         </div>
    </section>
  );
}

export default Hero;