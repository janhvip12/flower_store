import React from 'react';

const Part5 = () => {
  return (
    <div className='px-6 py-3'>
        <h2 className='font-lite text-[33px] mt-10 mb-10'>
            My flower shop in Pune
        </h2>

        <div className='font-nato font-light'>
            <h6 className='text-[19px] mb-3'> Address </h6>
            <p className='text-[18px] mb-3'>
            203-Q Rahi Heights<br/>
            Lane-13L Pune
            </p>

            <h6 className='text-[19px] mb-3'> Contact  </h6>
            <p className='text-[18px] mb-5'>
            987-654-321<br/>
            info@jasfloral.com
            </p>

            <h6 className='text-[19px] mb-3'>Working hours</h6>
            <p className='text-[18px] mb-3'>
            Monday-Friday <br/>
            9am - 8pm
            </p>
        </div>
        <img src='https://images.unsplash.com/photo-1607238218233-20b7dbb40e2b?q=80&w=1186&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        className='w-full h-[300px] rounded-[20px] object-cover mt-10 mb-10'
        />
    </div>
  )
}

export default Part5
