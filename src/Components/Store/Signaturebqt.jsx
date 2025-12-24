import React from 'react';
import { BsBagHeart } from "react-icons/bs";
import Part1 from '../Part1';
import Container from '../../MainCard/Container';
import FormPage from '../FormPage';

const Signaturebqt = () => {
  return (
    <div className='bg-pink-100'>
      <Part1 />
      <div className='px-6 py-3 '>
        <button className='mt-8 ml-[70%] md:ml-[90%] text-[40px]'>
          <BsBagHeart />
        </button>

      <div id='cards' className='mt-20 grid grid-cols-1 place-items-center gap-15 md:grid-cols-3'>
        <Container
        pic='https://i.pinimg.com/736x/7a/38/f6/7a38f696b19196f8199c2dd50a4bd2d7.jpg'
        product="Chocolate Bouquet"
        price="1999"
        />

        <Container
        pic='https://i.pinimg.com/736x/b4/96/5b/b4965b8cb496cad3ebeec28096f5f450.jpg'
        product="Money Bouquet"
        price="4999"
        />

        <Container
        pic='https://i.pinimg.com/736x/bb/ae/b9/bbaeb92839dbc3b3f7dc4c623dcc6b4e.jpg'
        product="Photo-card Bouquet"
        price="1200"
        />

        <Container
        pic='https://i.pinimg.com/736x/4c/20/66/4c2066f3e1db83ff21792d7554decda3.jpg'
        product="Stuff-toys Bouquet"
        price="3000"
        />

        <Container
        pic='https://i.pinimg.com/736x/4c/b6/1b/4cb61b03a102ecfbaf9eabfb92fa9009.jpg'
        product="Crochet Bouquets"
        price="1700"
        />

        <Container 
        pic='https://i.pinimg.com/736x/40/b3/7a/40b37ae4bc29f0094b45c8235166997a.jpg'
        product="Butterfly LED Bouquet"
        price="3500"
        />

        <Container
        pic='https://i.pinimg.com/1200x/42/82/9e/42829e400546892d17c5b86fe931e0d1.jpg'
        product="Accessories Bouquet"
        price="1500"
        />

        <Container 
        pic="https://i.pinimg.com/736x/92/70/58/9270588cac15d22663fc9f435c333457.jpg"
        product="Inside the balloon"
        price="2700"
        />
      </div>

      <div className='mt-30 mb-3'>
        <FormPage />
      </div>

   
      </div>
    </div>
  )
}

export default Signaturebqt;
