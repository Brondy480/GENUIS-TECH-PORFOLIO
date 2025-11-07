import React from 'react'
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const Testimonials = () => {
 return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-gray-800">
          What Our{" "}
          <span className="text-blue-500">Clients</span>{" "}
          <span className="text-orange-400">Say</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
        </p>
      </div>

      {/* Card Container */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative bg-gradient-to-r from-blue-50 to-orange-50 rounded-3xl p-12 shadow-md">
          {/* decorative large circles (optional) */}
          <div className="absolute left-8 top-10 w-20 h-20 bg-blue-100 rounded-full opacity-60 pointer-events-none"></div>
          <div className="absolute right-10 bottom-12 w-20 h-20 bg-orange-100 rounded-full opacity-50 pointer-events-none"></div>

          {/* Quote icon */}
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white rounded-full p-4 inline-flex items-center justify-center shadow-md">
              <FaQuoteLeft className="text-2xl" />
            </div>
          </div>

          {/* Stars */}
          <div className="flex justify-center mt-6 mb-6">
            <div className="flex space-x-2 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-xl" />
              ))}
            </div>
          </div>

          {/* Testimonial text */}
          <div className="text-center">
            <p className="text-xl md:text-2xl italic text-gray-700 max-w-3xl mx-auto leading-relaxed">
              "The mobile app they developed for us has been a game-changer. User engagement increased by <span className="font-semibold">300%</span> after launch. Their expertise in both iOS and Android development is outstanding."
            </p>
          </div>

          {/* Client info */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Michael Chen"
              className="w-14 h-14 rounded-full shadow-md border-4 border-white"
            />
            <div className="text-left">
              <p className="font-semibold text-gray-900">Michael Chen</p>
              <p className="text-gray-600 text-sm">Founder, HealthTracker</p>
              <p className="text-gray-500 text-sm">HealthTracker Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials
