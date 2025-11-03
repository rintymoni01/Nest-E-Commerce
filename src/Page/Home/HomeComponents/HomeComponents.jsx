import React from 'react';
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

const HomeComponents = () => {
    return (
        <div className='flex justify-between items-center container mx-auto px-8'>
           <div className='flex gap-8 py-8 items-center '>
            <h1 className='text-2xl font-semibold text-[#253D4E] hover hover:text-[#00D390] '>Featured Categories</h1>
            <p  className='hover text-gray-500 hover:text-[#00D390] '>Cake & Milk</p>
            <p  className='hover text-gray-500 hover:text-[#00D390] '>Coffes & Teas</p>
            <p  className='hover text-gray-500 hover:text-[#00D390]'>Ped Foods</p>
            <p  className='hover text-gray-500 hover:text-[#00D390]'>Vegetables</p>
           </div>
           <div className='flex gap-3 '>
            <p className='text-gray-500 hover hover:text-[#00D390]'><FaArrowLeft /></p>
                <p className='text-gray-500 hover hover:text-[#00D390]'><FaArrowRight /></p>
                
           </div>
        </div>
    );
};

export default HomeComponents;