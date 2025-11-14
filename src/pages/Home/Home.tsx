import React from 'react'
import Hero from '../../components/Hero'
import Features from '../../components/Features'
import Benefits from '../../components/Benefits'
import PricingSection from '../../components/PricingSection'
import Faq from '../../components/Faq'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Features/>
        <Benefits/>
        <PricingSection/>
        <Faq/>
    </div>
  )
}

export default Home
