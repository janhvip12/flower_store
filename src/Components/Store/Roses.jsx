import React from 'react'
import { BsBagHeart } from "react-icons/bs";
import Part1 from '../Part1';
import Container from '../../MainCard/Container';
import FormPage from '../FormPage';

const Roses = () => {
  return (
    <div>
      <Part1 />
      <div className='px-6 py-3 bg-pink-100'>
        <button className='mt-8 ml-[70%] md:ml-[90%] text-[40px]'>
          <BsBagHeart />
        </button>

        <div id='cards' className='flex flex-col justify-center items-center gap-15 mt-20'>
                    
          <Container 
          pic="https://i.pinimg.com/736x/80/6f/7e/806f7e7ba50d11ff3dce08d48a511131.jpg"
          product="Violet Roses"
          price="1300"
          />

                    
          <Container 
          pic="https://i.pinimg.com/1200x/c3/59/81/c35981becbb82aa22f12483c5cec95c5.jpg"
          product="Sunflower"
          price="1890"
          />

                    
          <Container 
          pic="https://i.pinimg.com/736x/ac/d5/ac/acd5accb3403605bf7bca1db6556498c.jpg"
          product="Tulips"
          price="1100"
          />

                    
          <Container 
          pic="https://i.pinimg.com/736x/b2/18/39/b21839fd296d31a35fddf3c35b6e885f.jpg"
          product="Red Heart"
          price=""
          />

                    
          <Container 
          pic="https://i.pinimg.com/736x/20/d9/75/20d975ae5d4f33d0caed1a0dad56b4a1.jpg"
          product="Wild flower"
          price="1500"
          />

                            
          <Container 
          pic="https://i.pinimg.com/736x/ab/69/b4/ab69b4b5840290f6b1f2271fa8d51f08.jpg"
          product="Orchid"
          price="499"
          />

                            
          <Container 
          pic="https://i.pinimg.com/1200x/5a/aa/36/5aaa362e40725f5fcbd55fad0d23accb.jpg"
          product="Peony"
          price="1299"
          />

          <Container 
          pic='https://i.pinimg.com/736x/0b/02/98/0b0298cb17629bb6caa6e08e7ded426c.jpg'
          product='White Roses'
          price="600"
          />

          <Container 
          pic='https://i.pinimg.com/1200x/58/0b/a7/580ba7c9aaf5a92d3493a02d29816a29.jpg'
          product='Gypsophila'
          price="550"
          />
        </div>

        <div className='mt-30 mb-3'>
          <FormPage />
        </div>


      </div>
    </div>
  )
}

export default Roses
