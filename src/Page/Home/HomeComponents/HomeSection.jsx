import React from 'react';
import useData from '../../../Hooks/useData';
import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";


const HomeSection = () => {
    const {products} =useData()
    return (
        <div className='items-center container mx-auto px-18'>
            <div>
<div className='grid grid-cols-4 gap-5'>
    {products.slice(0,8).map(p=>(
        <div key={p.id} className='border rounded-md border-gray-200 items-center'>
            <img className='h-60 w-65  hover:scale-105 transition overflow-hidden duration-700' src={p.image} alt="" />
          <div className='px-3'>
              <p className='text-gray-500 text-xs pb-3'>{p.title}</p>
            <p className='text-gray-700 font-bold'>{p.shortDescription}</p>
           <div className='gap-3 flex py-2'>
            <div className='flex items-center text-orange-500 text-xs'>
             <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke />
           </div>
           <p className='text-gray-500 '>(3.5)</p>
           </div>
           <p className='text-gray-500 text-xs'>By <span className='text-[#3BB77E]'>Stouffer</span></p>
           <div className='flex items-center justify-between'>
            <p className='text-[#3BB77E] font-bold py-3'>$28.85 <span className='line-through text-xs text-gray-500'> $32.8</span></p>
           <div className='py-1 px-3 bg-[#d2e7dd] rounded-md hover  hover:bg-[#3BB77E]'>
            <div className='text-[#3BB77E] flex gap-2 items-center hover duration-500 cursor-pointer hover:text-white'>
           <IoCartOutline className='font-bold'/>
           <p className='font-semibold '>Add</p>
           </div>
          </div>
           </div>
           </div>
        </div>
    ))}

</div>
<div className='pt-15'>
    <h3 className='text-gray-700 pb-10 text-3xl font-bold'>Daily Best Sells</h3>
     <div className='grid grid-cols-5 gap-5'>
    {products.slice(10,15).map(p=>(
        <div key={p.id} className='border rounded-2xl border-gray-200 items-center overflow-hidden'>
            <img className='h-50 w-70 hover:scale-105 transition  duration-700 object-cover' src={p.image} alt="" />
          <div className='px-3 py-3'>
              <p className='text-gray-500 text-xs pb-3'>{p.title}</p>
            <p className='text-gray-700 font-bold'>{p.shortDescription}</p>
           <div className='gap-3 flex py-2'>
            <div className='flex items-center text-orange-500 text-xs'>
             <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke />
           </div>
           <p className='text-gray-500 '>(3.5)</p>
           </div>
           <p className='text-gray-500 text-xs'>By <span className='text-[#3BB77E]'>Stouffer</span></p>
           
            <p className='text-[#3BB77E] font-bold py-3'>$28.85 <span className='line-through text-xs text-gray-500'> $32.8</span></p>
            <p className='text-gray-500  text-xs pb-3'>Solid:90/120</p>
           <div className='py-2 px-3 bg-[#d2e7dd] rounded-md hover   hover:bg-[#3BB77E]'>
            
          
            <div className='text-[#3BB77E] flex gap-2 items-center  justify-center hover cursor-pointer hover:text-white'>
           <IoCartOutline className='font-bold'/>
           <p className='font-semibold '>Add To Cart</p>
           </div>
         
           </div>
           </div>
        </div>
    ))}
</div>
 </div>
            </div>
        </div>
    );
};

export default HomeSection;