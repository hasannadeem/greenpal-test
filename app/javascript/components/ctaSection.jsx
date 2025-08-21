import React from 'react';
import Button from './button';

const CTASection = () => {
  return (
    <div className="bg-gradient-to-r from-[#093856] to-[#135274] py-10 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 text-white px-6">
      <div className="w-full max-w-md">
        {/* Main heading */}
        <h1 className="text-[34px] sm:text-4xl md:text-5xl font-semibold mb-0 leading-tight text-left scale-y-95">
          Tired of unreliable lawn services? So are we...
        </h1>
        <h2 className="text-[34px] sm:text-4xl md:text-5xl font-semibold mb-6 sm:mb-8 text-left scale-y-95">
          See how it works
        </h2>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8 text-left leading-relaxed mr-12">
          Save Time, Save Money, Book a great local landscaping service in 
          Indianapolis now with GreenPal.
        </p>

        {/* Call to action text */}
        <p className="text-lg sm:text-xl text-orange-400 mb-2 text-left font-normal mr-24">
          Click here to watch how GreenPal works &#x2935;
        </p>

        {/* Video thumbnail container */}
        <div className="mb-8">
          <img 
            src="/vid.png" 
            alt="GreenPal video thumbnail" 
            className="w-full h-auto rounded-2xl shadow-lg"
          />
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
    </div>
  );
};

export default CTASection;