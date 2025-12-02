import React from "react";
import { BiCategory } from "react-icons/bi";
import { IoSearchOutline } from "react-icons/io5";
import { IoStar } from "react-icons/io5";
import { IoStarHalf } from "react-icons/io5";

const BlogComponents = () => {
  return (
   <div>
     <div className="flex items-center container mx-auto px-10 justify-between pt-10">
      <div className="flex gap-4 items-center">
        <div>
          <img className="h-11 w-11" src="\image\category-1.svg" alt="" />
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-700">Recips Articles</p>
        </div>
      </div>
      <div className="flex  gap-3">
        <div className="flex items-center text-xs justify-center border-gray-200 rounded-md border py-2 w-27 text-gray-500">
          <BiCategory />
          <div>
            <select name="" id="">
              <option value="">Show: 50 </option>
              <option>15</option>
              <option>20</option>
              <option>25</option>
              <option>27</option>
            </select>
          </div>
        </div>
        <div className="flex text-xs w-34 items-center justify-center rounded-md border-gray-200 border py-2 text-gray-500">
          <BiCategory />
          <select>
            <option value="">Sort: Featured</option>
            <option value="">Newest</option>
            <option value="">Wait</option>
          </select>
        </div>
        <div className="border border-gray-300 w-80 rounded-md pt-1 px-2">
          <div className="flex justify-between items-center">
            <input type="text" placeholder="Search" />
            <div className="text-xl">
                <IoSearchOutline />
            </div>
          </div>
        </div>
   </div>
      </div>


      <div className="flex gap-5 pt-10 px-10 container mx-auto">
        <div className="border rounded-2xl border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-1.png" alt="" />
        <div className="pl-4">
            <p className="text-gray-500 text-xs py-3">Side Dish</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] duration-700">Summer Quinoa Salad Jars <br /> with Lemon Dill</h2>
        <div className="flex text-xs text-gray-500 pt-3 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p>
        </div>
        </div>
      </div>
       <div className="border rounded-2xl w-80 border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-5.png" alt="" />
       <div className="pl-4">
         <p className="text-gray-500 text-xs pt-3">Salad</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] py-3 duration-700">Caprese Chicken with brSmashed Potatoes</h2>
        <div className="flex text-xs text-gray-500 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p> 
       </div>
        </div>
      </div>
       <div className="border rounded-2xl border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-3.png" alt="" />
        <div className="pl-4">
            <p className="text-gray-500 text-xs py-3">Side Dish</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] duration-700">The Intermediate Guide <br /> to Healthy Food</h2>
        <div className="flex text-xs pt-3 text-gray-500 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p>
        </div>
        </div>
      </div>

      <div className=" border border-gray-300 py-7 px-4 rounded-3xl w-70">
        <h3 className="text-xl font-bold text-gray-800 pb-7 ">Category</h3>
        <hr className="w-60 pt-7 text-gray-300"/>

        <div className="border py-1 border-gray-200 px-3 rounded-md">
        <div className="flex items-center justify-between">

          
             <div className="flex items-center gap-3 " >
             <img className="h-8 w-8" src="/image/category-1.svg" alt="" />
            <p className=" text-gray-500 ">Milks & Dairies</p>
           </div>
            <div className="h-7 w-7 rounded-full flex justify-center items-center bg-[#a6e4c7]">
                <p className="text-xs">28</p>
            </div>
          </div>
        </div>
      
      <div className="py-3">
          <div className="border py-1 border-gray-200 px-3 rounded-md">
        <div className="flex items-center justify-between">

          
             <div className="flex items-center gap-3 " >
             <img className="h-8 w-8" src="/image/category-2.svg" alt="" />
            <p className=" text-gray-500 ">Clothing</p>
           </div>
            <div className="h-7 w-7 rounded-full flex justify-center items-center bg-[#a6e4c7]">
                <p className="text-xs">30</p>
            </div>
          </div>
        </div>
       
      </div>
        <div className="border py-1 border-gray-200 px-3 rounded-md">
        <div className="flex items-center justify-between">

          
             <div className="flex items-center gap-3 " >
             <img className="h-8 w-8" src="/image/category-3.svg" alt="" />
            <p className=" text-gray-500 ">Pet Foods</p>
           </div>
            <div className="h-7 w-7 rounded-full flex justify-center items-center bg-[#a6e4c7]">
                <p className="text-xs">20</p>
            </div>
          </div>
        </div>
      <div className="py-3">
        
        <div className="border py-1 border-gray-200 px-3 rounded-md">
        <div className="flex items-center justify-between">

          
             <div className="flex items-center gap-3 " >
             <img className="h-8 w-8" src="/image/category-4.svg" alt="" />
            <p className=" text-gray-500 ">Baking material</p>
           </div>
            <div className="h-7 w-7 rounded-full flex justify-center items-center bg-[#a6e4c7]">
                <p className="text-xs">34</p>
            </div>
          </div>
        </div>
      </div>
        
        <div className="border py-1 border-gray-200 px-3 rounded-md">
        <div className="flex items-center justify-between">

          
             <div className="flex items-center gap-3 " >
             <img className="h-8 w-8" src="/image/category-5.svg" alt="" />
            <p className=" text-gray-500 ">Fresh Fruit</p>
           </div>
            <div className="h-7 w-7 rounded-full flex justify-center items-center bg-[#a6e4c7]">
                <p className="text-xs">43</p>
            </div>
          </div>
        </div>
      </div>

      
    </div>



<div className="flex">
     <div className="border rounded-2xl border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-6.png" alt="" />
        <div className="pl-4">
            <p className="text-gray-500 text-xs py-3">Salad</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] duration-700">The Intermediate Guide <br /> to Healthy Food</h2>
        <div className="flex text-xs pt-3 text-gray-500 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p>
        </div>
        </div>
      </div>
        <div className="border rounded-2xl border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-7.png" alt="" />
        <div className="pl-4">
            <p className="text-gray-500 text-xs py-3">Side Dish</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] duration-700">The Intermediate Guide <br /> to Healthy Food</h2>
        <div className="flex text-xs pt-3 text-gray-500 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p>
        </div>
        </div>
      </div>
        <div className="border rounded-2xl border-gray-100 shadow-md">
        <img className="h-65 w-80 rounded-2xl" src="/image/blog-8.png" alt="" />
        <div className="pl-4">
            <p className="text-gray-500 text-xs py-3">Salad</p>
        <h2 className="text-xl font-semibold text-gray-800 hover hover:text-[#29A56C] duration-700">The Intermediate Guide <br /> to Healthy Food</h2>
        <div className="flex text-xs pt-3 text-gray-500 gap-3">
            <p>25 April Views</p>
        <p>2024 126k </p>
        <p> 4 mins read</p>
        </div>
        </div>
      </div>
  <div>
      <p className="text-2xl font-semibold text-gray-700 pb-5">Trending Now</p>
      <hr className="text-gray-300 w-45 pb-5"/>
    <div className="flex gap-3  ">
<img className="h-20 w-20" src="/image/thumbnail-3.jpg" alt="" />
<div>
    <h3 className="text-[#29A56C] font-bold">Chen Cardigan</h3>
    <p className="text-gray text-xs">$99.50</p>
   <div className="flex items-center text-orange-400">
     <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
   </div>
  </div>
</div>
<hr className="text-gray-300 w-65 " />
    <div className="flex gap-3  ">
<img className="h-20 w-20" src="/image/thumbnail-7.jpg" alt="" />
<div>
    <h3 className="text-[#29A56C] font-bold">Chen Cardigan</h3>
    <p className="text-gray text-xs">$99.50</p>
   <div className="flex items-center text-orange-400">
     <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
   </div>
  </div>
</div>
<hr className="text-gray-300 w-65 "/>
    <div className="flex gap-3 ">
<img className="h-20 w-20" src="/image/thumbnail-6.jpg" alt="" />
<div>
    <h3 className="text-[#29A56C] font-bold">Chen Cardigan</h3>
    <p className="text-gray text-xs">$99.50</p>
   <div className="flex items-center text-orange-400">
     <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
   </div>
  </div>
</div>
<hr className="text-gray-300 w-65 "/>
    <div className="flex gap-3 ">
<img className="h-20 w-20" src="/image/thumbnail-5.jpg" alt="" />
<div>
    <h3 className="text-[#29A56C] font-bold">Chen Cardigan</h3>
    <p className="text-gray text-xs">$99.50</p>
   <div className="flex items-center text-orange-400">
     <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
   </div>
  </div>
</div>
<hr className="text-gray-300 w-65 "/>
    <div className="flex gap-3 ">
<img className="h-20 w-20" src="/image/thumbnail-4.jpg" alt="" />
<div>
    <h3 className="text-[#29A56C] font-bold">Chen Cardigan</h3>
    <p className="text-gray text-xs">$99.50</p>
   <div className="flex items-center text-orange-400">
     <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
   </div>
  </div>
</div>
<hr className="text-gray-300 w-65 "/>
      </div>
      

</div>

    
      </div>
  );
};

export default BlogComponents;
