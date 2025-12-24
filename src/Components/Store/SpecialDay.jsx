import React from 'react'
import { BsBagHeart } from "react-icons/bs";
import Part1 from '../Part1';
import Container from '../../MainCard/Container';
import FormPage from '../FormPage';

const SpecialDay = () => {
  return (
    <div>
      <Part1 />
      <div className='px-6 py-3 bg-pink-100'>
        <button className='mt-8 ml-[70%] md:ml-[90%] text-[40px]'>
          <BsBagHeart />
        </button>

        <div id='cards' className='flex flex-col justify-center items-center gap-15 mt-20'>

          <Container 
          pic="https://i.pinimg.com/736x/d1/8d/9a/d18d9aec0a162cec4c6f1300e42830a5.jpg"
          product="Birthday Bouquet"
          price="2000"
          />

          <Container 
          pic="https://i.pinimg.com/736x/76/3a/3b/763a3bfa84d276cae0d668ee04474f86.jpg"
          product="Anniversay bouquet"
          price="799"
          />

          <Container 
          pic="https://i.pinimg.com/736x/43/62/c1/4362c13873b7ab147c2d3cf0900f9fc3.jpg"
          product="Baby Shower"
          price="2600"
          />

          <Container 
          pic="https://i.pinimg.com/736x/35/17/22/3517225d77bc96bd19bafdad740808e8.jpg"
          product="Graduation Day"
          price="1999"
          />

          <Container 
          pic="https://i.pinimg.com/1200x/03/03/cb/0303cbb3689b67e9ad1991139a38e9f5.jpg"
          product="for the bride"
          price="3000"
          />

          <Container 
          pic="https://i.pinimg.com/1200x/d8/1d/a5/d81da5288ac966cab650cbbc7a83705b.jpg"
          product="for him"
          price="3300"
          />

        </div>

        <div className='mt-30 mb-3'>
          <FormPage />
        </div>



      </div>
    </div>
  )
}

export default SpecialDay
