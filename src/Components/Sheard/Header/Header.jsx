import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div className='flex items-center container  mx-auto justify-between border px-8 border-gray-200 py-2'>
        <div className=' h-10 w-55 rounded-md  items-center pt-2 bg-[#00D390] pl-6'>
            
            <h1>Browse All Catagories</h1>
        </div>
        <div className='flex gap-6  items-center '>
            <div className='flex gap-1'>
                <img src="src/assets/Image/icon-hot.svg" alt="" />
            <Link to="/deals" className='hover hover:text-[#00D390]'>Deals</Link>
            </div>
             <Link to="/" className='hover hover:text-[#00D390]'>Home</Link>
              <Link to="/about" className='hover hover:text-[#00D390]'>About</Link>
               <Link to="/shop" className='hover hover:text-[#00D390]'>Shop</Link>
                <Link to="/vandors" className='hover hover:text-[#00D390]'>Vandors</Link>
                 <Link to="/mega" className='hover hover:text-[#00D390]'>Mega manu</Link>
                  <Link to="/blog" className='hover hover:text-[#00D390]'>Blog</Link>
                   <Link to="/page" className='hover hover:text-[#00D390]'>Page</Link>
                    <Link to="/contact" className='hover hover:text-[#00D390]'>Contact</Link>
                    <div className='flex gap-2'>
                        <img className='' src="src/assets/Image/icon-headphone.svg" alt="" />
                        <div >
                            <p className='font-bold text-2xl text-[#00D390]'>1900-888</p>
                        <p className='text-gray-500 text-xs'>24/7 support center</p>
                        </div>
                    </div>
        </div>
        </div>
    );
};

export default Header;