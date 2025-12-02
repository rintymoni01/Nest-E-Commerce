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
            <div className=' py-7'>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.4851008789096!2d90.42419807526656!3d23.76573408818768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c754583dd209%3A0xdd0c5fcc7d2d3836!2sBdcalling%20IT%20Ltd.%20-%20Corporate%20Office!5e0!3m2!1sen!2sbd!4v1763915946449!5m2!1sen!2sbd"  className='h-80 w-400 rounded-md' ></iframe>
            </div>
        </div>
    );
};

export default ContactContainer;