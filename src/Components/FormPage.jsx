import React, { useState } from 'react';
import { FaFacebook, FaInstagram  } from "react-icons/fa";
import { Link } from 'react-router-dom';



const FormPage = () => {
    const[name, setName] = useState();
    const[email,setEmail]= useState();
    const[error,setError] = useState();
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!email, !name){
            setError("This field is required");
        }
        else{
            setError("");
            console.log("submitted", email,name)
        }
    };
  return (
    <div className='bg-black/10 px-6 py-3'>
        <h2 className='font-lite text-[33px] mt-13 text-center mb-7'>Get in touch</h2>
        <form onSubmit={handleSubmit}>
            <div className='flex flex-col font-nato gap-1'> 
                <label className='text-[22px]'> Name* </label>
                <input type='text'
                placeholder='Your name'
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className={`bg-white px-3 py-4 text-[17px] rounded-[15px] outline-black border-black/20 border-2 mb-5
                    ${error ? "border-red-500" : "border-black/20"}`
                }
                />
                {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}

                <label className='text-[22px]'> Last Name</label>
                <input type='text'
                placeholder='Your last name'
                className='bg-white px-3 py-4 text-[17px] rounded-[15px] outline-black border-black/20 border-2 mb-5'
                />

                <label className='text-[22px]'>Your email*</label>
                <input type='email'
                placeholder='Your email address'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`bg-white px-3 py-4 text-[17px] rounded-[15px] outline-black border-black/20 border-2 mb-5' ${error ? "border-red-500" : "border-black/20"}`}
                />
                {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}

                <label className='text-[22px]'> Message*</label>
                <input type='text'
                placeholder='Your message'
                required
                className='bg-white px-3 pt-4 py-16 text-[17px] rounded-[15px] outline-black border-black/20 border-2 mb-5'
                />
            </div>

            <div className='flex justify-center'>
            <button className='bg-transparent px-12 py-3 border-2 text-[25px]  border-black rounded-[35px] mt-10'>
                SUBMIT
            </button></div>
        </form>
        
        <div className='flex mt-10 justify-center gap-7 text-[30px] '>
            <FaFacebook/> <FaInstagram />
        </div>  

        <div className='flex justify-center items-center flex-col gap-5 mt-10 mb-30 text-[18px]'>
            <Link to="/about">About</Link>
            <Link to="/shop"> Shop </Link>
        </div>

        <div className='flex justify-center items-center gap-3 mb-10'>
            <img src='src/images/logo1.png'
            className='h-20 w-20 rounded-[50%] object-cover'/>
            <h6 className='font-display text-[40px]'>Bloom & Root</h6>
        </div>
    </div>
  )
}

export default FormPage
