import React from 'react'
import './App.css'
import Home from './components/home'
import Navbar from './components/navbar'
import About from './components/About'
import Work from './components/Work'
import Testimonial from './components/Testimonial'
import Blog from './components/Blog'
import Contacts from './components/Contacts'
import Services from './components/Services'
import {Link, Route, Routes} from 'react-router-dom'
function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/work' element={<Work />} />
      <Route path='/testimonial' element={<Testimonial />} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/contact' element={<Contacts />} />
      <Route path='/services' element={<Services />} />
    </Routes>
    {/* <Services /> */}
    {/* <Home /> */}
    {/* <About /> */}
    {/* <Work /> */}
    {/* <Testimonial /> */}
    {/* <Blog /> */}
    {/* <Contacts /> */}
    </>
  )
}
export default App