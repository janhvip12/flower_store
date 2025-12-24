import React from 'react'
import { useNavigate } from 'react-router-dom';

const Card = ({image,title, link}) => {
  const navigate = useNavigate();
  return (
    <div className='relative'>
      <img src={image} 
      className=' w-full h-[600px] rounded-[15px] object-cover'
      />

      <div className='absolute inset-0 flex flex-col justify-center items-center gap-50 text-white'>
        <h2 className='text-[40px]'>{title}</h2> 
        <button className='bg-transparent text-[25px] font-bold border-white border-2 px-20 py-3 rounded-[35px] hover:bg-white hover:text-black' 
        onClick={() => navigate(link)}>
        SEE MORE
        </button>
      </div>

    </div>
  )
}

export default Card;
