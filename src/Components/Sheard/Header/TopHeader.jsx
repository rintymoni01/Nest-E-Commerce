import React from 'react';
import { IoIosSearch } from "react-icons/io";




const TopHeader = () => {
    return (
       <div className='shadow-md '>
         <div className='flex gap-15 items-center px-8 pb-5 '>
           <div className=''>
             <img className=' w-48' src="src/assets/Image/logo.svg" alt="" />
           </div>
            <div>
                 <div className='flex gap-2 border h-12 w-130 border-[#00D390] rounded-md items-center'>
                <p className=' pl-3'>All catagories  </p>
                |
                <div className='flex gap-60 items-center '>
                    <p className='text-gray-500 text-xs'>Search for items..</p>
                
                    <IoIosSearch />
                
                </div>
            </div>

            </div>
            <div className='flex gap-6 items-center'>
                <div className='flex gap-1'>
                    <img className='h-6 w-12' src="src/assets/Image/icon-compare.svg" alt="" />
                    <p className='text-gray-400'>Compare</p>
                </div>
                <div className='flex gap-1'>
                    <img className='h-6 w-12' src="src/assets/Image/icon-heart.svg" alt="" />
                    <p className='text-gray-400'>Wishlist</p>
                </div>
                <div className='flex gap-1'>
                    
                    <img className='h-6 w-12' src="src/assets/Image/icon-cart.svg" alt="" />
                    <p className='text-gray-400'>Cart</p>
                </div>
                <div className='flex gap-1'>
                <img className='h-6 w-12' src="src/assets/Image/icon-user.svg" alt="" />
                    <p className='text-gray-400'>Contact</p>
                </div>
            </div>
        </div>

       </div>
    );
};

export default TopHeader;