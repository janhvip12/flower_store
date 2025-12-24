import React from 'react'

const Container = ({pic,product,price}) => {
  return (
    <div className='flex flex-col justify-center items-center gap-2'>
      <img src={pic} 
      className='w-[400px] h-[500px] object-cover rounded-[25px]'/>
      <h2 className='text-[25px]'>{product}</h2>
      <p className='text-[22px]'> ₹{price}</p>
      <button className='text-[22px] px-6 py-2 rounded-[35px] border-2 border-white bg-black/90 text-white'>
        Add to Cart
    </button>
    </div>
  )
}

export default Container
