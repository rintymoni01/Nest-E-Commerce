import React from 'react';
import { FaArrowRight } from "react-icons/fa";

const ComponentsCard = () => {
    return (
        <div className='px-8  flex items-center justify-between container mx-auto gap-3 pb-10'>
            <div className='flex items-center  h-55 w-110 rounded-md px-4 bg-[#F1EAD9]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' text-[#253D4E] pb-6 hover:scale-105 transition duration-500'>Everyday Fresh<br/>& Clean with <br/>Our Products</h1>
                <div className='flex gap-2 items-center  h-8 rounded-md w-25 cursor-pointer duration-700 text-white text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="public/image/banner-1.png" alt="" />
            </div>
            
           
        </div>
            <div className='flex items-center  h-55 w-110 rounded-md px-4 bg-[#F3E9E9]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' font-xl text-[#253D4E] pb-6  hover:scale-105 transition duration-500'>Make your Breakfast <br/>Healthy and Easy</h1>
                <div className='flex gap-2 items-center  h-8 rounded-md cursor-pointer duration-700 text-white w-25 text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="public/image/banner-2.png" alt="" />
            </div>
            
           
        </div>
            <div className='flex items-center  h-55 w-110 rounded-md px-4  bg-[#E9ECF4]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' text-[#253D4E] pb-6  hover:scale-105 transition duration-500'>The best Organic <br />Products Online</h1>
                <div className='flex gap-2 items-center text-white h-8 cursor-pointer duration-700 rounded-md w-25 text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="public/image/banner-3.png" alt="" />
            </div>
            
           
        </div>
        </div>
    );
};

export default ComponentsCard;