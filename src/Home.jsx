import React from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Aboutus from './components/Aboutus'
import OurServices from './components/OurServices'
import OurPorfolio from './components/OurPorfolio'
import OurTeam from './components/OurTeam'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function Home() {
  return (
    <div>
    <Hero/>
    <Aboutus/>
    <OurServices/>
    <OurPorfolio/>
    <OurTeam/>
    <Testimonials/>
    <Contact/>
    <Footer/>
      
    </div>
  )
}

export default Home
