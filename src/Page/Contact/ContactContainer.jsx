import React from 'react';

const ContactContainer = () => {
    return (
        <div>
            <div className='flex justify-between container mx-auto items-center px-18 gap-4 pt-20'>
                <div>
                    <h3 className='text-2xl font-semibold text-[#00D390]'>How can help you ?</h3>
                    <h1 className='text-4xl font-bold text-[#253D4E] py-7'> Let us know <br />how  we can <br />help you</h1>
                    <p className='text-xs text-gray-500 '>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p><br />
                          <p className='text-xs text-gray-500 '>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p>


                </div>
                <div>
                    <h1 className='text-xl font-semibold text-[#253D4E] pt-36'>01. Visit Feedback</h1>
                      <p className='text-xs text-gray-500 py-5'>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p>


                    <h1 className='text-xl font-semibold text-[#00D390]'>03. Billing Inquiries</h1>
                      <p className='text-xs text-gray-500 py-5'>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p>
                   

                </div>
                <div>
                    <h1 className='text-xl font-semibold text-[#253D4E] pt-36'>02. Employer Services</h1>
                     <p className='text-xs text-gray-500 py-5'>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p>


                    <h1 className='text-xl font-semibold text-[#253D4E]'>04.General Inquiries</h1>
                     <p className='text-xs text-gray-500 py-5'>Lorem ipsum dolor sit amet, consectetur 
                        adipiscing  elit.<br /> Ut elit tellus, luctus
                         nec ullamcorper  mattis, pulvinar<br /> dapibus leo.</p>
                                 
                </div>
            </div>
            <div className=' items-center container mx-auto'>
                <img className='h-100 w-420 py-7' src="src/assets/Image/images (3).jpeg" alt="" />
            </div>
        </div>
    );
};

export default ContactContainer;