import React from 'react';
import { IoIosArrowForward } from 'react-icons/io';
import { IoHomeOutline } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';


const CategoryBlog = () => {
    
    return (
        <div>
              <div className='bg-[url("/image/bg.webp")] bg-cover bg-center h-50 rounded-md'>
          
                        
          <div className='flex justify-between container mx-auto px-10 items-center pt-15'>
              <div>
              
                      <h1 className='text-4xl font-semibold text-gray-700'>Snack</h1>
                      <div className='flex gap-4 items-center py-5'>
          <div className='flex gap-2 items-center '>
              <IoHomeOutline className='text-[#3BB77E] text-tp hover hover:text-orange-400' />
              <p className='text-[#3BB77E] text-xs hover hover:text-orange-400'>Home </p>
              <IoIosArrowForward  className='text-xs text-gray-500'/>
          </div>
          
          <div className='flex gap-3'>
               <p  className='text-xs text-gray-500'>Shop</p> 
          <IoIosArrowForward className='text-xs text-gray-500'/>
          </div>
            <p  className='text-xs text-gray-500'>Snack</p>
          </div>
                   </div>
          <div className='flex gap-4'>
              <div className='h-10 w-29 items-center flex gap-1 justify-center text-[#3BB77E] rounded-full px-2 bg-white'>
                  <RxCross2 />
                  <p>Cabbage</p>
              </div>
              <div  className='h-10 w-29 flex gap-1 items-center justify-center text-gray-700 rounded-full px-2 bg-white'>
                  <RxCross2 />
                   <p>Broccoli </p>
              </div>
              <div  className='h-10 w-29 flex gap-1 items-center justify-center text-[#3BB77E] rounded-full px-2 bg-white'>
                  <RxCross2 />
                   <p>Artichoke </p>
              </div>
              <div  className='h-10 w-29 flex gap-1 items-center justify-center text-gray-700 rounded-full px-2 bg-white'>
                  <RxCross2 />
                   <p>Celery</p>
              </div>
               <div className='h-10 w-29 flex gap-1 items-center justify-center text-[#3BB77E] rounded-full px-2 bg-white'>
                  <RxCross2 />
                   <p>Spinach</p>
               </div>
          </div>
              </div>
                     </div>
          
        </div>
    );
};

export default CategoryBlog;