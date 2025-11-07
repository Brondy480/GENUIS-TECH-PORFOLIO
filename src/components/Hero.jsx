import React from 'react'
import artifitial from '../assets/artifitial.jpg'
import { FaRocket } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";

function Hero() {
  return (
<div className='h-screen mt-[40px] relative bg-cover bg-center' style={{backgroundImage:`url(${artifitial})`}}>
<div className='inset-0 absolute bg-gradient-to-r from-blue-900/50 via-yellow-900/50 to-violet-900/50 backdrop-blur-xm'>
<div className='flex flex-col gap-[70px] items-center text-center '>

<h1 className='text-7xl text-white font-bold mt-20'>
Welcome to <span className='text-blue-300  animate-float-slow-delay'>Genius Tech</span></h1>
<h1 className='text-2xl text-gray-300 font-bold'>
Turning Ideas Into Digital Reality</h1>

<div className='max-w-l mx-auto text-lg font-bold text-gray-300 bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50  w-[700px] rounded-lg h-auto'>
We specialize in creating innovative digital solutions that transform your ideas into powerful, user-friendly applications.
 From web development to mobile apps and stunning designs.</div>

<div className="flex gap-10 justify-between">
  <button className="bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50 w-[182px] rounded-lg h-auto text-gray-300 text-1xl font-bold flex justify-center items-center gap-1 animate-float-slow">
    <FaRocket />
    <p>Let's build Together</p>
  </button>

  <button className="bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50 w-[182px] rounded-lg h-10 text-gray-300 text-1xl border-2 border-blue-300 flex justify-center items-center gap-1 font-bold animate-float-slow-delay">
    <FaVideo />
    <p>View our work</p>
  </button>
</div>

<div className='flex justify-around gap-10 w-[1000px] mb-10'>
<div className='grid text-white font-bold text-2xl bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50  w-[300px] rounded-lg h-auto text-white text-1xl font-bold '>
<h1>50+</h1>
<h1>project completed</h1>
</div>
<div className='grid text-white font-bold text-2xl bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50  w-[300px] rounded-lg h-auto text-white text-1xl font-bold'>
<h1>25+</h1>
<h1>Happy Clients
</h1>
</div>
<div className='grid text-white font-bold text-2xl bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50  w-[300px] rounded-lg h-auto text-white text-1xl font-bold'>
<h1 className='text-white text-2xl'>3+</h1>
<h1>Years Experience</h1>
</div>
<div className='grid text-white font-bold text-2xl bg-gradient-to-r from-blue-900/50 via-gray-900/50 to-orange-900/50  w-[300px] rounded-lg h-auto text-white text-1xl font-bold'>
<h1>24/7</h1>
<h1>Support</h1>
</div>
</div>


</div>

</div>


</div>
  )
}

export default Hero
