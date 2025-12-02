import React from 'react';
import { IoIosArrowForward } from 'react-icons/io';
import { IoHomeOutline } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';
import { BiSolidCategory } from "react-icons/bi";
import { MdKeyboardArrowDown } from "react-icons/md";
import useData from '../../Hooks/useData';
import { FaStar } from 'react-icons/fa';
import { FaRegStarHalfStroke } from 'react-icons/fa6';
import { LuShoppingCart } from "react-icons/lu";
import { IoMdArrowRoundForward } from "react-icons/io";
import { IoMdArrowRoundBack } from "react-icons/io";
import { BsStarFill } from "react-icons/bs";
import { PiTelegramLogoDuotone } from 'react-icons/pi';



const ShopCategory = () => {
    const{products,categories}=useData()
    return (
        <div>
           <div className='pt-10'>
         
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


           <div className='pt-10 flex justify-between items-center container mx-auto px-10'>
            <p className='text-gray-500 text-xs'>We found 29 items for you!</p>

           <div className='flex gap-4'>
             <div className='flex gap-3 border border-gray-300 px-2 w-30 rounded-md py-3'>
                <BiSolidCategory className='text-gray-800'/>
                <p className='text-xs text-gray-500'>Show:50 </p>
                <MdKeyboardArrowDown className='text-gray-500'/>

                </div>
            <div className='flex gap-3 border border-gray-300  w-46 px-2 items-center justify-center rounded-md py-3'>
                <BiSolidCategory className='text-gray-800'/>
                <p className='text-xs text-gray-500'>Sort by:Featured </p>
                <MdKeyboardArrowDown  className='text-gray-500'/>
           </div>
            </div>
           </div>








           <div className='grid grid-cols-12 pt-10  container mx-auto px-10 gap-5 '>
            <div className='col-span-8 grid grid-cols-4 gap-5'>

    {
    products.slice(0,8).map(p=>(
        <div  key={p.id} className='border border-gray-200 rounded-md pt-5'>
            <img className='h-35 w-35 pl-5' src={p.image} alt="" />
            <div className='px-3'>
                <p className='text-xs text-gray-500 pt-2'>{p.title}</p>
                <p className=' text-gray-800 font-semibold py-1'>{p.slug}</p>
               
                <div className='flex  items-center gap-3'>
                    <div className='flex text-xs text-yellow-500'>
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke />
                    </div>
                    <div className='text-gray-500 text-xs'>
                        (3.5)
                    </div>
                    
                </div>
                 <p className='text-gray-500 text-xs py-2'>By <span className='text-[#3BB77E] '>StarKist</span></p>
                 <div className='flex gap-3 py-2'>
                    <p className='text-[#3BB77E] th'>$28.85 <span className='text-gray-500 line-through'>$32.8</span></p>
                 <div className='flex gap-1 items-center justify-center  text-[#3BB77E] rounded-md font-bold px-1  tp  bg-[#d8f8e9]'>
                    <LuShoppingCart />
                 <p>Add</p>
                 </div>
                 </div>
            </div>
        </div>
    ))
}
            </div>



            
            <div className='col-span-4 flex flex-col gap-2 '>
                <h1 className='text-2xl font-semibold text-gray-700'>Category</h1>
                <hr className='text-gray-300'/>
{categories.slice(10,15).map(c=>(
    <div  key={c.id} className='flex gap-2 border border-gray-300 items-center py-3 rounded-md'>
        <img className='h-25 w-25' src={c.image} alt="" />
        <div>
            <p className='text-xs text-gray-500'>{c.name}</p>
             <p className='text-gray-800 tc'>{c.shortDescription}</p>
        <div className='flex items-center gap-8'>
            <p className='text-[#3BB77E] tp'>Views: {c.views}</p>
             <div className=' bg-[#00D390] py-1 w-35 rounded-md gap-1'>
            <div className='flex text-white items-center justify-center '>
                <IoMdArrowRoundForward />
            <p>View More</p>
            <IoMdArrowRoundBack />
            </div>
        </div>
        
        
            </div>
          
        </div>
    </div>
))}
            </div>



            
           </div>
          <div className="flex gap-4 py-20 px-10">
  {products.slice(10, 14).map((p) => (
    <div  className="relative h-full " key={p.id}>
      
    
         {/* Image */}
      <img className="w-80 h-70 object-cover rounded-xl" src={p.image} alt="" />
 <div className='pl-10 py-4'>
      {/* Overlay div */}
      <div className=" pl-4 absolute  bg-white w-60 pt-5  rounded-xl top-55 shadow-md   z-10  duration-300 hover:scale-105 ">
      <h3 className='text-xs text-gray-700 font-bold'> Signature Wood-Fired Mushroom</h3>
    <div className='flex items-center gap-4'>
          <div className='flex py-3 items-center text-yellow-500'>
        <BsStarFill />
      <BsStarFill /><BsStarFill /><BsStarFill /><BsStarFill />
      </div>
 <p className='text-xs text-[#3BB77E] '>(3.0)</p>
    </div>
<div className='flex items-center gap-6 '>
    <p className='pb-3 tp text-gray-600'>By Progresso</p>
  <div className='flex gap-1 items-center justify-center  text-[#3BB77E] rounded-md font-bold px-1  tp  bg-[#d8f8e9]'>
                    <LuShoppingCart />
                 <p>Add</p>
                 </div>
</div>
      </div>
     </div>

    </div>
  ))}
</div>








<div className='py-10'>
    <div className='h-[50vh] bg-[url("/image/slide.png")]   '>
                    <div className='pt-30 px-5'>
                       <div className='flex justify-between container mx-auto px-5'>
                       <div>
                          <h1 className='text-4xl font-semibold text-gray-800'>
                            Stay home & get your daily <br /> needs from our shop
                        </h1>

                        <p className='text-gray-500 py-5 text-xl'>
                            Start You'r Daily Shopping with <span className='text-[#00D390]'>Nest Mart</span>
                        </p>

                        <div className='flex bg-white h-14 w-[350px] justify-between items-center rounded-4xl pl-2'>

                            <div className='flex gap-2 items-center'>
                                <PiTelegramLogoDuotone className='text-2xl text-gray-600' />

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className='outline-none'
                                />
                            </div>

                            <button className='px-7 py-4 rounded-4xl bg-[#00D390] text-white'>
                                Subscribe
                            </button>

                        </div>
                    </div>
                       
                    <div className=''>
                       <img className='h-66 w-150' src="/image/banner-9.png" alt="" />

</div>
                       </div>
                    </div>
                </div>   
</div>

        </div>  
        </div>
    );
};

export default ShopCategory;