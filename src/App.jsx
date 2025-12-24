import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Part1 from './Components/Part1'
import Part1A from './Components/Part1A';
import Part2 from './Components/Part2'
import Part3 from './Components/Part3'
import Part4 from './Components/Part4'
import Part5 from './Components/Part5'
import Reviews from './Components/Reviews'
import FormPage from './Components/FormPage'
import Signaturebqt from './Components/Store/Signaturebqt';
import SpecialDay from './Components/Store/SpecialDay';
import Roses from './Components/Store/Roses';
import HomePage from './Components/HomePage';
const App = () => {
  return (
    <Routes>
      <Route
      path='/'
      element={
      <div className='flex flex-col'>
        <img src='/src/images/bg.avif' className='w-full h-screen object-cover relative'/>
          <Part1 />
          <Part1A />
          <Part2 />
          <Part3 />
          <Part4 />
          <Part5 />
          <Reviews />
          <FormPage />
      </div>
      }
      />
      <Route path='/home' element={<HomePage/>}/>
      <Route path='/about' element={<Part3 />} />
      <Route path='/shop' element={<Part2/>} />
      <Route path='/contact' element={<Part5 />} />
      <Route path='/signature' element={<Signaturebqt />} />
      <Route path='/special' element={<SpecialDay />} />
      <Route path='/roses' element={<Roses />} />
    </Routes>


  )
}

export default App
