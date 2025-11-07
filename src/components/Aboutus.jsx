import React from 'react'
import genuis from '../assets/genuis.png'

function Aboutus() {
  return (
    <section className="bg-gray-50 py-20 px-6 md:px-16 lg:px-28">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-extrabold mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-orange-400">Genius Tech</span>
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            At Genius Tech, we believe that every great idea deserves to become a digital reality. 
            Founded with a vision to bridge the gap between imagination and innovation, we are a forward-thinking tech startup 
            dedicated to delivering cutting-edge digital solutions.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Our team of passionate developers, designers, and strategists work collaboratively to transform complex challenges 
            into elegant, user-friendly solutions. We don't just build software – we craft experiences that drive growth and 
            success for our clients.
          </p>

          <p className="text-gray-700 leading-relaxed">
            With expertise spanning web development, mobile applications, and brand design, we pride ourselves on being your 
            complete digital partner. Innovation, reliability, and trust are at the core of everything we do.
          </p>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-600">
                To empower businesses with innovative technology solutions that inspire growth and long-term success.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading force in digital transformation, making technology accessible, creative, and impactful.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative flex justify-center items-center">
          <img
            src={genuis}
            alt="Genius Tech Logo"
            className="rounded-2xl shadow-lg w-[400px] md:w-[480px]"
          />

          {/* Floating Icon - Innovation */}
          <div className="absolute -top-8 -left-6 bg-white shadow-md p-3 rounded-xl flex flex-col items-center">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white p-2 rounded-lg">
              
            </div>
            <span className="text-sm font-medium text-gray-700 mt-1">Innovation</span>
          </div>

          {/* Floating Icon - Teamwork */}
          <div className="absolute -bottom-8 -right-6 bg-white shadow-md p-3 rounded-xl flex flex-col items-center">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white p-2 rounded-lg">
              
            </div>
            <span className="text-sm font-medium text-gray-700 mt-1">Teamwork</span>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Aboutus
