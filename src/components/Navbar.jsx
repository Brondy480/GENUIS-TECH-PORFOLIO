import React from 'react'

function Navbar() {
  return (
    <div>
    <nav className='h-[70px] bg-gray-200 fixed top-0 right-0 left-0 z-50   '>
    <div className='flex mx-20 h-full justify-between text-md items-center'>
    <div className='flex gap-5'>
    <a className='w-10 bg-violet-500 text-center text-white font-bold rounded-lg h-8 bg-gradient-to-r from-blue-900/50 via-yellow-900/50 to-orange-900/50 backdrop-blur-xm'>G</a>
      <a>Genuis tech</a>
    </div>
     <div className='flex justify-between gap-6'>
     <a>Home</a>
      <a>Home</a>
       <a>Home</a>
        <a>Home</a>
     </div>
     </div>
    </nav>
      
    </div>
  )
}

export default Navbar
