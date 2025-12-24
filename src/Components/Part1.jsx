import React, { useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { FaInstagram, FaFacebook} from "react-icons/fa";
import { BsBagHeart } from "react-icons/bs";
import { Link } from 'react-router-dom';

const Part1 = () => {
  const[open,setOpen] = useState(false);
  const toggleMenu = () => {
    setOpen(!open);
  }
  return (
    <div className='w-full flex flex-col gap-15 absolute px-6 py-3'>
      {/* Mobile VIEW */}
      <div id='nav' className='md:hidden flex items-center justify-between'>
        <div id='left'>
          <img src='src/images/logo1.png' className='w-18 h-17'/>
        </div>

        <div id='right' className='relative inline-block'>
          <button onClick={toggleMenu}>
            <GiHamburgerMenu className='text-[70px] cursor-pointer'/>
          </button>
            {open && (
              <ul className='absolute bg-pink-100 shadow-1g text-black font-bold w-[300px] top-23 right-2 py-4 space-y-2.5 text-center'>
                <li className='cursor-pointer hover:bg-stone-400 hover:text-black'>
                  <Link to='/home'> Home </Link>
                </li>  

                <li className='cursor-pointer hover:bg-stone-400 hover:text-black'>
                 <Link to='/shop'>shop</Link> 
                </li>

                <li className='cursor-pointer hover:bg-stone-400 hover:text-black'>
                  <Link to='/about'> About </Link>
                </li>

                <li className='cursor-pointer hover:bg-stone-400 hover:text-black'>
                  <Link to='/contact'> Contact </Link> 
                </li>
              </ul>
            )}


        </div>

      </div>


      {/* DESKTOP VIEW */}
      <div id='desktop-nav' className='hidden md:flex items-center justify-between'>
        <div id='left' className='flex justify-around gap-6'>
            <img src='/src/images/logo1.png' className='h-20 w-20 rounded-[50%] object-cover'/>
            <button className='font-bold text-[35px] font-display '>Bloom & Root </button>
            <ul className='flex items-center justify-around gap-15 text-white font-bold text-[23px] ml-5'>
              <li className='hover:text-gray-700 hover:scale-150'>
                <Link to='/home'> Home </Link>
              </li>
                
              <li className='hover:text-gray-700 hover:scale-150'>
                <Link to='/shop'> Shop </Link>
              </li>

              <li className='hover:text-gray-700 hover:scale-150'>
                <Link to='/about'> About </Link>
              </li>

              <li className='text-white hover:text-gray-700 hover:scale-150' >
                <Link to='/contact'> Contact </Link> 
              </li>
            </ul>
        </div>
        <div id='right' className='flex items-center gap-15 mr-20 cursor-pointer'>
          <FaInstagram className='text-white text-[25px] hover:text-gray-700 hover:scale-200' />
          <FaFacebook className='text-white text-[25px] hover:text-gray-700 hover:scale-200'/>
          <BsBagHeart className='text-white text-[35px] hover:text-gray-700 hover:scale-200' />
        </div>
      </div>
 
    </div>
  )
}

export default Part1
