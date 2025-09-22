import React from "react";
import '../components/home.css'

const Home =()=>{
    return(
        <>
        <div className='image'>
      <div className='text'>
      <p className='color'>Currently available for freelance <br />Worldwide  <i className="fa-solid fa-arrow-right rotat"></i></p>
      <hr className='line'/>
      <h1 className='heading'>Create Visual <br />Designer</h1>
      <div className='item'>
        <div className='ite'>
          <i class="fa-solid fa-arrow-right white"></i>
          <div className='play'><i class="fa-solid fa-play pla"></i>   </div>
          <p className='p'>Work <br /> process</p>       
        </div>
        <div className='dot'></div>
      </div><br />
      </div>
      <img src="./Screenshot_2025-09-12_232728-removebg-preview.png" alt="" className='img'/>
    </div>
        </>
    )
}
export default Home