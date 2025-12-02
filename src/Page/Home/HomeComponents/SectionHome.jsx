import React from 'react';
import useData from '../../../Hooks/useData';
import { IoIosArrowForward } from "react-icons/io";
import { IoStar, IoStarHalf } from "react-icons/io5";
import { PiTelegramLogoDuotone } from "react-icons/pi";

const SectionHome = () => {
    const { products, categories } = useData();

    return (
        <div className='py-5'>

            {/* Deals Of The Day */}
            <div className='items-center container mx-auto px-5'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-3xl font-semibold text-gray-700 py-10 pb-10'>
                        Deals Of The Day
                    </h1>

                    <div className='flex gap-2 items-center'>
                        <p className='hover:text-[#3BB77E] text-gray-500 cursor-pointer'>
                            All Deals
                        </p>
                        <IoIosArrowForward className='hover:text-[#3BB77E] text-gray-500 cursor-pointer' />
                    </div>
                </div>

                <div className='flex gap-5'>
                    {products.slice(16, 20).map((p) => (
                        <div key={p.id} className='hover:scale-105 transition overflow-hidden'>
                            <img className='h-[300px] w-[300px] rounded-3xl object-cover' src={p.image} alt="" />
                        </div>
                    ))}
                </div>
            </div>








            

            {/* Tabs Section */}
            <div className='pt-20'>
                <div className='flex items-center justify-between container mx-auto px-5 text-3xl font-bold text-gray-700 pb-10'>

                    <p className='hover:text-[#00D390] duration-700 border-b border-gray-300 py-4 cursor-pointer'>
                        Top Selling
                    </p>

                    <p className='hover:text-[#00D390] duration-700 border-b border-gray-300 py-4 cursor-pointer'>
                        Trending Products
                    </p>

                    <p className='hover:text-[#00D390] duration-700 border-b border-gray-300 py-4 cursor-pointer'>
                        Recently added
                    </p>

                    <p className='hover:text-[#00D390] duration-700 border-b border-gray-300 py-4 cursor-pointer'>
                        Top Rated
                    </p>
                </div>











                {/* Category Cards */}
                <div className='grid grid-cols-4 gap-2 px-5 pb-20'>
                    {categories.slice(18, 30).map((c) => (
                        <div key={c.id} className='flex border border-gray-100 rounded-md pt-2 p-2 gap-2'>

                            <img className='h-20 w-20' src={c.image} alt="" />

                            <div>
                                <h1 className='text-gray-700 text-sm'>{c.shortDescription}</h1>

                                <div className='flex gap-2 items-center'>
                                    <div className='flex items-center text-orange-400'>
                                        <IoStar /><IoStar /><IoStar /><IoStar /><IoStarHalf />
                                    </div>
                                    <p className='text-gray-500 text-xs'>(4.0)</p>
                                </div>

                                <div className='flex gap-7'>
                                    <p className='text-xs text-gray-700'>Views: {c.views}</p>
                                    <p className='text-xs text-gray-700'>Read Time: {c.readTime}</p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/*========>>>>>> Banner Section <<<<<<<<<<<<<================*/}
                <div className='h-[60vh] bg-[url("/image/slide.png")]   '>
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
                       
                    <div className='items-center justify-center'>
                       <img className='h-86 w-150' src="/image/banner-9.png" alt="" />


</div>
                       </div>
                    </div>
                </div>      





               

            </div>
        </div>
    );
};

export default SectionHome;
