import React from 'react';
import { FaArrowRight } from "react-icons/fa";

const ComponentsCard = () => {
    return (
        <div className='px-8  flex items-center justify-between container mx-auto gap-3 pb-10'>
            <div className='flex items-center  h-55 w-110 rounded-md px-2 bg-[#F1EAD9]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' text-[#253D4E] pb-6'>Everyday Fresh<br/>& Clean with <br/>Our Products</h1>
                <div className='flex gap-2 items-center  h-8 rounded-md w-25 text-white text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="src/assets/Image/banner-1-removebg-preview.png" alt="" />
            </div>
            
           
        </div>
            <div className='flex items-center  h-55 w-110 rounded-md px-2 bg-[#F3E9E9]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' font-xl text-[#253D4E] pb-6'>Make your Breakfast <br/>Healthy and Easy</h1>
                <div className='flex gap-2 items-center  h-8 rounded-md text-white w-25 text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="src/assets/Image/banner-2-removebg-preview.png" alt="" />
            </div>
            
           
        </div>
            <div className='flex items-center  h-55 w-110 rounded-md px-2 bg-[#E9ECF4]'>
            <div className='   items-center pt-10'>
              
                 <h1 className=' text-[#253D4E] pb-6'>The best Organic <br />Products Online</h1>
                <div className='flex gap-2 items-center text-white h-8 rounded-md w-25 text-xs pl-2 bg-[#00D390] hover hover:bg-[#FDC040]'>
                    <p className=''>Shop Now</p>
                    <FaArrowRight />
                   </div>
                </div>
                 <div>
                <img className='h-40 w-65' src="src/assets/Image/banner-3-removebg-preview.png" alt="" />
            </div>
            
           
        </div>
        </div>
    );
};

export default ComponentsCard;