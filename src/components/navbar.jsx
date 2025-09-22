import React from "react";
import '../components/navbar.css'
import {Link} from 'react-router-dom';
const Navbar =()=>{
    return(
        <>
        <div className='logo'>
      <div className='log'><p className='M'>M</p>
      <h3 className='name'>Matias</h3></div>
      <ul>
        <li className='home'><Link to="/"style={{color:'chartreuse',textDecoration:'none'}}>Home</Link></li>
        <li><Link to="/about"style={{color:'white',textDecoration:'none'}}>About</Link></li>
        <li><Link to="/work"style={{color:'white',textDecoration:'none'}}>Works</Link></li>
        <li><Link to="/services"style={{color:'white',textDecoration:'none'}}>Services</Link></li>
        <li><Link to="/testimonial"style={{color:'white',textDecoration:'none'}}>Testimonial</Link></li>
        <li><Link to="/blog"style={{color:'white',textDecoration:'none'}}>Blog</Link></li>
        <li><Link to="/contact"style={{color:'white',textDecoration:'none'}}>Contacts</Link></li>
      </ul>
      <button className='button'>Let's talk <i className="fa-solid fa-arrow-right"></i></button>
    </div>
    </>
    )
}
export default Navbar