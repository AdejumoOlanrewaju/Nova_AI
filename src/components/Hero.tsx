import React from 'react'
import { BsLightningChargeFill } from "react-icons/bs";
import adminImg from "../assets/img/admin-img.jpeg"
const Hero = () => {
  return (
    <section className='hero-section min-h-screen py-20'>
      <div className="hero-content mx-auto max-w-7xl text-center">
        <span className='hero-highlight-text mx-auto py-2 px-4 rounded-xl '>
            <BsLightningChargeFill/>
            <span>Start your journey with us today</span>
        </span>
        <h2 className='text-white hero-title mt-3'>
            <span className='block'>Simplify Your Workflow </span>
            <span className='block'>With AI Powered Solutions</span>
        </h2>
        <p className='text-sm sm:text-base mt-5 text-width'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex dolore voluptatum itaque molestias illum quod consequatur velit officiis nostrum quia quaerat iusto nihil eveniet provident, enim totam consequuntur necessitatibus quae?</p>
        <button className="util-cta hero-btn">Get Started</button>

        <div className="gradient-img-container mt-5">
            <img className='mt-7 rounded-lg mx-auto' src={adminImg} alt="admin template image" />
        </div>
      </div>

      <div className="logo-container">
        <div className="logo-item">
          <span className="logo"></span>
          <span className="text"></span>
        </div>
      </div>
    </section>
  )
}

export default Hero
