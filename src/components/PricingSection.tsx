import { BiCheckCircle, BiChevronRight } from 'react-icons/bi'

const PricingSection = () => {
    return (
        <section className='pricing-section'>
            <div className="md:max-w-[90%] max-w-[90rem] mx-auto">
                <h2 className='section-title text-center'>
                    <span className='block'>Choose the Plan</span>
                    <span className='block'>That's Right For You</span>

                </h2>
                <p className='mt-5 text-gray-300 text-center mx-auto lg:max-w-4xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae voluptatem ex porro quidem non laboriosam deserunt beatae, necessitatibus unde tempora fuga, provident sunt? Unde neque ducimus sapiente enim ex totam.</p>
                <div className="flex flex-wrap gap-2 items-center mt-16 justify-center">
                    <div className='price-div border border-gray-300 py-5 px-7 rounded-lg '>
                        <div>
                            <span className='text-gray-400'>Free</span>
                            <p className='mt-4 max-w-[33ch] text-xl'>Everything you need to supercharge your productivity</p>

                            <h4 className='mt-3 flex items-start gap-2'>
                                <span className='text-4xl '>$0</span>
                                <span className='text-gray-400 translate-y-2'>/month</span>
                            </h4>
                        </div>
                        <div className='py-3'>
                            <p className='text-gray-300'>What's included</p>
                            <ul className='flex flex-col gap-3 mt-2'>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>Everything is free</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>More than 10000 extensions</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>Custom Extensions</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>Developer tools</span>
                                </li>
                            </ul>
                        </div>
                        <button className='pricing-cta flex gap-1 justify-center items-center'>
                            <span>Download Now</span>
                            <BiChevronRight className='text-2xl translate-y-[1px]' />
                        </button>
                    </div>
                    <div className='price-div border border-gray-300 py-5 px-7 rounded-lg pro-price'>
                        <div>
                            <span className='text-gray-400'>Pro</span>
                            <p className='mt-4 max-w-[33ch] text-xl'>Everything you need to supercharge your productivity</p>

                            <h4 className='mt-3 flex items-start gap-2'>
                                <span className='text-4xl '>$8</span>
                                <span className='text-gray-400 translate-y-2'>/month</span>
                            </h4>
                        </div>
                        <div className='py-3'>
                            <p className='text-gray-300'>What's included</p>
                            <ul className='flex flex-col gap-3 mt-2 pricing-info'>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Everything is free</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Enigma AI</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Cloud Sync</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Custom Themes</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>More than 10000 extensions</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Custom Extensions</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <span className='icon-span'>
                                        <BiCheckCircle />
                                    </span>
                                    <span>Developer Tools</span>
                                </li>
                            </ul>
                        </div>
                        <button className='pricing-cta flex gap-1 justify-center items-center'>
                            <span>Download Now</span>
                            <BiChevronRight className='text-2xl translate-y-[1px]' />
                        </button>
                    </div>
                    <div className='price-div border border-gray-300 py-5 px-7 rounded-lg '>
                        <div>
                            <span className='text-gray-400'>Free</span>
                            <p className='mt-4 max-w-[33ch] text-xl'>Everything you need to supercharge your productivity</p>

                            <h4 className='mt-3 flex items-start gap-2'>
                                <span className='text-4xl '>$5</span>
                                <span className='text-gray-400 translate-y-2'>/month</span>
                            </h4>
                        </div>
                        <div className='py-3'>
                            <p className='text-gray-300'>What's included</p>
                            <ul className='flex flex-col gap-3 mt-2'>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>More than 20000 extensions</span>
                                </li> 
                                 <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>24/7 Contact Support</span>
                                </li>  
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>Unlimited users</span>
                                </li>
                                <li className='flex gap-2 items-center text-gray-300'>
                                    <BiCheckCircle />
                                    <span>More Developer tools</span>
                                </li>
                            </ul>
                        </div>
                        <button className='pricing-cta flex gap-1 justify-center items-center'>
                            <span>Download Now</span>
                            <BiChevronRight className='text-2xl translate-y-[1px]' />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default PricingSection
