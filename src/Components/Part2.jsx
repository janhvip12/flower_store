import React from 'react'
import Card from '../MainCard/Card'

const Part2 = () => {
  return (
    <div className='bg-black/10 px-6 py-3 '>
      <h2 className='text-center mt-15 mb-15 font-lite text-[33px]'>Explore my creations</h2>

      <div className='flex flex-col gap-5 mx-auto mb-15'>
      <Card 
      image="https://www.fnp.com/images/pr/l/v20240227153721/sweetheart-chocolate-bouquet_1.jpg"
      title="Signature bouquets"
      link="/signature"
      />

      <Card image="https://images.unsplash.com/photo-1494336956603-39a3641efa1c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      title="For The Special day" 
      link="/special"
      />

      <Card image="https://plus.unsplash.com/premium_photo-1673809129550-b8ddd6d54cde?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      title="Flower bouquet"
      link="/Roses"
      />
      
      </div>

    </div>
  )
}

export default Part2
