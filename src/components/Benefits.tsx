import React from 'react'
import { BsLightningChargeFill } from 'react-icons/bs'
import adminImg from "../assets/img/admin-img.jpeg"
import adminImg2 from "../assets/img/financial-dashboard-img.jpeg"

const Benefits = () => {
    return (
        <section className='benefits-section'>
            <div className="flex gap-6 lg:gap-0 flex-col lg:flex-row justify-between max-w-7xl mx-auto">
                <div className="text-content max-w-[700px] w-full lg:w-[50%]">
                    <span className='benefit-highlight-text py-2 px-4 rounded-xl '>
                        <BsLightningChargeFill />
                        <span>Creative Excellence</span>
                    </span>
                    <h3 className="content-title mt-2">
                        Focus More On The Actual Work And Let AI Do The Rest For You
                    </h3>
                    <p className='mt-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magnam ut fuga maxime placeat saepe adipisci rem eaque, quasi minus, nihil perspiciatis id sequi corrupti. Pariatur nostrum et odit doloribus explicabo!</p>
                </div>

                <div className="gradient-img-container w-full lg:w-[46%]">
                    <img className=' rounded-lg mx-auto' src={adminImg2} alt="admin template image" />
                </div>
            </div>
        </section>
    )
}

export default Benefits
