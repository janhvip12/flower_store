import React from 'react';
import { useNavigate } from 'react-router-dom';

const Part1A = () => {
  const navigate = useNavigate();
  return (
    <div className='w-full absolute top-80 flex flex-col justify-center gap-15'>
        <div className='text-center text-[35px] font-bold font-mono md:text-[70px] text-pink-100'>
        THE ART OF SAYING<br/>
           WITH FLOWERS     
     </div> 
     
      <div className='text-center text-[26px] font-lite py-4 bg-black/10'>
        Flower arrangements delivered to your doorstep
      </div>
      
      <div className='text-center'>
        <button onClick={() => navigate('/shop')}
        className='bg-amber-50 text-[25px] px-8 py-4 rounded-[35px] cursor-pointer hover:border-black hover:border-4'>
          CHOOSE YOURS
        </button>
      </div>
    </div>
  )
}

export default Part1A;
