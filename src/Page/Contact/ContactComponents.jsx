import React from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
import { PiTelegramLogoDuotone } from 'react-icons/pi';


const ContactComponents = () => {
    return (
  <div>
        <div className='py-10  container mx-auto px-18 items-center'>
          <div >
            <div className='flex justify-between items-center pb-10'>
               <div >
                <h1 className='text-[#3BB77E] font-bold text-xl'>Office</h1>
                <p className='text-xs text-gray-500 py-1'>205 North Michigan Avenue, Suite 810 </p>
                  <p className='text-xs text-gray-500 py-1'>Chicago, 60601, USA </p>
                  <p className='text-xs text-gray-500 py-1'> Phone: (123) 456-7890 </p>
                    <p className='text-xs text-gray-500 py-1 pb-5'>Email: contact@Evara.com</p>
                    <div className='flex gap-1 items-center text-white bg-[#00D390] w-25 h-9 text-xs pl-2 rounded-md'>
                        <FaMapMarkerAlt />
                      <p>View map</p>
                      

                </div>
            </div>
            <div >
                <h1 className='text-[#3BB77E] font-bold text-xl'>Office</h1>
                <p className='text-xs text-gray-500 py-1'>205 North Michigan Avenue, Suite 810 </p>
                  <p className='text-xs text-gray-500 py-1'>Chicago, 60601, USA </p>
                  <p className='text-xs text-gray-500 py-1'> Phone: (123) 456-7890 </p>
                    <p className='text-xs text-gray-500 py-1 pb-5'>Email: contact@Evara.com</p>
                    <div className='flex gap-1 items-center text-white bg-[#00D390] w-25 h-9 text-xs pl-2 rounded-md'>
                        <FaMapMarkerAlt />
                      <p>View map</p>
                      

                </div>
            </div>
             <div >
                <h1 className='text-[#3BB77E] font-bold text-xl'>Office</h1>
                <p className='text-xs text-gray-500 py-1'>205 North Michigan Avenue, Suite 810 </p>
                  <p className='text-xs text-gray-500 py-1'>Chicago, 60601, USA </p>
                  <p className='text-xs text-gray-500 py-1'> Phone: (123) 456-7890 </p>
                    <p className='text-xs text-gray-500 py-1 pb-5'>Email: contact@Evara.com</p>
                    <div className='flex gap-1 items-center text-white bg-[#00D390] w-25 h-9 text-xs pl-2 rounded-md'>
                        <FaMapMarkerAlt />
                      <p>View map</p>
      </div>
                      

                </div>
            </div>
            </div>


  </div>



            <div className='flex justify-between container mx-auto px-10'>
           <div className=''>
            <div>
              <p className='text-[#3BB77E]  font-bold'>Contact form</p>
              <h2 className='text-gray-700 text-3xl font-semibold py-4'>Drop Us a Line</h2>
              <p className='text-gray-500 text-xs pb-5'>Your email address will not be published. Required fields are marked *</p>
            </div>
              <div className='flex gap-5 py-5'>
               <div className='border pl-3  h-14 w-85 border-gray-200 rounded-md '>
                <input type="text" placeholder='First Name' />
              </div>
              <div className='border pl-3  w-85  h-14 border-gray-200 rounded-md '>
                <input type="text" placeholder='Your Email' />
              </div>
             </div>
            <div className='flex gap-5 pb-5'>
                <div className='border pl-3 w-85  h-14 border-gray-200 rounded-md '>
                <input type="text" placeholder='Your Phone' />
              </div>
              <div className='border pl-3 h-14 w-85  border-gray-200 rounded-md '>
                <input type="text" placeholder='Email' />
              </div>
            </div>
              <div className='border pl-3 h-40 w-175 border-gray-200 rounded-md '>
                <input type="text" placeholder='Message' />
              </div>
             <div className='pt-7'>
               <div className=' items-center text-center pt-4 duration-700 cursor-pointer bg-gray-800 hover hover:bg-[#3BB77E]  rounded-md h-13 w-45'>
                <p className='text-white '>Send Message</p>
              </div>
           </div>
             </div>
              <div>
                <img className='h-100 w-90 rounded-3xl' src="/image/contact-2.png" alt="" />
              </div>
            </div>

            <div className='pt-10'>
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
                                   <img className='h-67 w-148' src="public/image/banner-13.png" alt="" />
            
            </div>
                                   </div>
                                </div>
                            </div>   
            </div>
        </div>
    );
};

export default ContactComponents;