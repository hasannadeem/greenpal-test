import React from 'react';
import Button from './button';

export default function AboutCity({ 
  city = 'Indianapolis',
  state = 'Indiana',
  className = '',
  ...props 
}) {
  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#E5F6FD] ${className}`} {...props}>
      <div className="max-w-2xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6 leading-tight px-10 scale-y-95">
          About {city} {state}
        </h2>
        
        {/* Brief description */}
        <p className="text-lg sm:text-xl text-[#868A8B] mb-8 leading-relaxed px-10">
          {city} is a city in {state}, United States.
        </p>
        
        {/* City image */}
        <div className="mb-8 px-2">
          <img 
            src="/cty.png" 
            alt={`${city} city skyline`}
            className="w-full h-auto rounded-3xl shadow-lg max-w-lg mx-auto"
          />
        </div>
        
        {/* Detailed description with fade effect */}
        <div className="relative mb-4">
          <p className="text-base sm:text-lg text-[#868A8B] leading-relaxed text-left">
            The city of {city} is the capital of the state of {state}. It is also the 
            second largest city in the state, which is part of the continental US. As of 2016 the 
            estimated population was 134,309.
          </p>
          {/* Gradient fade overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#E5F6FD] to-transparent"></div>
        </div>
        
        {/* Read More button */}
        <div className="mb-8">
          <button className="w-full sm:w-auto px-12 py-3 border-2 border-gray-400 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-all duration-200 text-base">
            Read More
          </button>
        </div>
        
        {/* See Prices button */}
        <div className="w-full">
          <Button
            size="large"
            className="w-full py-4 text-lg font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-full"
          >
            See Prices <span className='scale-y-75 inline-block'>&rang;</span>
          </Button>
        </div>
      </div>
    </section>
  );
}