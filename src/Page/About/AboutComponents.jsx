import React from 'react';

const AboutComponents = () => {
    return (
        <div>
            <div className='flex gap-8 items-center container mx-auto px-18 py-10'>
                <div>
                    <img className='h-160 w-150 rounded-2xl ' src="public/image/about-1.png" alt="" />
                </div>
                <div className='pt-6'>
                    <h1 className='text-3xl font-bold text-[#253D4E]'>Welcome to Nest</h1>
                    <p className='text-gray-400 py-5 '>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut <br />enim ad minim veniam, quis nostrud exercitation ullamco laboris <br /> nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor<br/>
                     in reprehenderit in voluptate id est laborum.<br/><br />

                    Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta <br />et Ut placerat legendos interpre.Donec vitae sapien 
                     ut libero <br/> venenatis faucibus. Nullam quis ante Etiam sit amet orci  eget.<br /> Quis commodo odio aenean sed adipiscing. Turpis massa  tincidunt<br /> dui ut ornare lectus. Auctor elit sed vulputate  mi sit amet. <br />
                    Commodo consequat. Duis aute irure dolor in reprehenderit in<br /> voluptate id est laborum.</p>
                   <div className='flex gap-2'>
                     <img className='h-50 w-50 ' src="public/image/about-2.png" alt="" />
                      <img className='h-50 w-50' src="public/image/about-3.png" alt="" />
                       <img className='h-50 w-50' src="public/image/about-4.png" alt="" />
                   </div>
                </div>
            </div>
            <div className='pl-130 py-10'>
                <h1 className='text-4xl font-semibold text-[#253D4E]'>What We Provide?</h1>
                <div >   
                </div>
<div className='items-center justify-center container mx-auto pl-20 pt-4'>

    <img className='' src="public/image/wave.png" alt="" />
</div>
            </div>
           
        </div>
    );
};

export default AboutComponents;