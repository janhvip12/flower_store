import React from 'react';
import { FaStar } from "react-icons/fa";

const Reviews = () => {
  return (
    <div className='relative'>
     <img src='https://images.unsplash.com/photo-1751579960340-0f6a868e3284?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
     className='w-full h-screen object-cover'
     />

     <div className='absolute top-15 left-1/2 transform -translate-x-1/2'>

        <div className='text-white flex flex-col gap-3'>
             <div id='rating' className='flex text-[18px] mx-auto'><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
             <div id='comment' className='text-[15px] text-center '>“This flower shop is an absolute gem! Every arrangement is fresh, beautifully crafted, and thoughtfully designed. The staff is warm, attentive, and truly passionate about their work. A reliable, charming place that consistently delivers beauty and quality.”</div>
             <img src='https://plus.unsplash.com/premium_photo-1734603746632-7471e664c195?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
             className='w-18 h-18 rounded-[50%] object-cover mx-auto'/>
             <div id='name' className='mx-auto text-[18px] font-bold'>Harshi Sachdev</div>
        </div>

        <div className='text-white flex flex-col gap-3 mt-13'>
             <div id='rating' className='flex text-[18px] mx-auto'><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
             <div id='comment' className='text-[15px] text-center '>“A lovely florist with beautifully crafted, fresh arrangements. The team is warm, attentive, and truly cares about every detail. A wonderful place to find heartfelt, high-quality flowers for any occasion.”</div>
             <img src='https://plus.unsplash.com/premium_photo-1736961711268-c87e46b22236?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
             className='w-18 h-18 rounded-[50%] object-cover mx-auto'/>
             <div id='name' className='mx-auto text-[18px] font-bold'>Rudra Krishna</div>
        </div>

     </div>
    </div>
  )
}

export default Reviews
