import React from 'react'
import adminImg from "../assets/img/admin-img.jpeg"
import adminImg2 from "../assets/img/financial-dashboard-img.jpeg"
import { BsLightningChargeFill } from 'react-icons/bs'

const Features = () => {
    return (
        <section className='features-section'>
            <div className="features-content mx-auto max-w-7xl text-center">
                <span className='hero-highlight-text mx-auto py-2 px-4 rounded-xl '>
                    <BsLightningChargeFill />
                    <span>Creative Excellence</span>
                </span>

                <h3 className='text-white section-title mt-3'>
                    <span className='block'>Powerful Features To </span>
                    <span className='block'>Simplify Your Scheduling</span>
                </h3>
                <p className='text-base mt-5 text-width'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex dolore voluptatum itaque molestias illum quod consequatur velit officiis nostrum quia quaerat iusto nihil eveniet provident</p>

            </div>

            <div className="mt-20">
                <div className="flex gap-6 lg:gap-0 flex-col lg:flex-row justify-between max-w-7xl mx-auto">
                    <div className="text-content w-full lg:w-[52%] lg:mt-12">
                        <span className='hero-highlight-text  py-2 px-4 rounded-xl '>
                            <BsLightningChargeFill />
                            <span>Creative Excellence</span>
                        </span>
                        <h4 className='content-title mt-3'>
                            Automate Meeting Scheduling
                        </h4>
                        <p className='lg:max-w-xl mt-3'>
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto neque cum assumenda libero animi rem at nemo repudiandae, cumque illo sed, distinctio praesentium sint iste aspernatur provident! Ab, provident sint?
                        </p>
                    </div>

                    <div className="gradient-img-container w-full lg:w-[46%]">
                        <img className=' rounded-lg mx-auto' src={adminImg2} alt="admin template image" />
                    </div>
                </div>
            </div>

            <div className="mt-20">
                <div className="flex gap-6 lg:gap-0 flex-col-reverse lg:flex-row justify-between max-w-7xl mx-auto">
                    <div className="gradient-img-container w-full lg:w-[46%]">
                        <img className=' rounded-lg mx-auto' src={adminImg} alt="admin template image" />
                    </div>

                    <div className="text-content w-full lg:w-[50%] lg:mt-12">
                        <span className='hero-highlight-text  py-2 px-4 rounded-xl '>
                            <BsLightningChargeFill />
                            <span>Lorem ipsum dolor sit amet.</span>
                        </span>
                        <h4 className='content-title mt-3'>
                            Get Smart Alerts To Stay On Track
                        </h4>
                        <p className=' mt-3'>
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto neque cum assumenda libero animi rem at nemo repudiandae, cumque illo sed, distinctio praesentium sint iste aspernatur provident! Ab, provident sint?
                        </p>
                    </div>

                    
                </div>
            </div>
        </section>
    )
}

export default Features
