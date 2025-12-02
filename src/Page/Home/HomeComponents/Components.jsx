import React from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import useData from '../../../Hooks/useData';



const Components = () => {
  const {categories} = useData()
  return (
    <div className='flex justify-between items-center container mx-auto px-18 pb-8'>
     <div className='w-115'>
     <SectionHeader  heading={"Popular Products"} discription={"Most demanded and frequently purchased items chosen by customers for their quality and value"}></SectionHeader>
     </div>
  
     <div className='flex gap-4 items-center'>
      {categories.slice(0,6).map(category=>(
        <div key={category.id} className='hover hover:text-green-600'>
         
          <p className='text-xs'>{category?.name}</p>
        </div>
      ))}
     </div>

      

     

    </div>
  );
};

export default Components;
