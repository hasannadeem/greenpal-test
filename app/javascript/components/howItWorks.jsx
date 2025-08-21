import React from 'react';
import CircImage from './circImage';
import Button from './button';

export default function HowItWorks({ 
  className = '',
  ...props 
}) {
  const steps = [
    {
      step: 1,
      title: 'Your Details',
      image: '/1.png', // placeholder for the form/search interface
      description: 'Enter your details to get started'
    },
    {
      step: 2,
      title: 'Choose a Pro',
      image: '/2.png', // placeholder for the provider list
      description: 'Select from our vetted professionals'
    },
    {
      step: 3,
      title: 'Book Your Appointment',
      image: '/3.png', // placeholder for the booking interface
      description: 'Schedule your service'
    }
  ];

  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-green-50 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-2">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600">
            Fast, Easy, & Free Quotes
          </p>
        </div>
        
        {/* Steps */}
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {/* Step Number and Title */}
              <div className="flex items-center justify-center mb-4">
                <span className="w-7 h-7 bg-green-500 text-gray-700 rounded-full flex items-center justify-center font-bold text-lg mr-1">
                  {step.step}
                </span>
                <span className="text-2xl font-semibold text-gray-700">
                  {step.title}
                </span>
              </div>
              
              {/* Circular Image */}
              <div className="mb-8">
                <CircImage 
                  src={step.image}
                  alt={step.title}
                  size="large"
                  className="border-4 border-[#b7d5c7]"
                />
              </div>
              
              {/* Dotted Line Connector (except for last step) */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-[-28px]">
                  <div className="w-1 h-16 border-l-2 border-dotted border-green-400"></div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Bottom CTA Button */}
        <Button
          type="submit"
          size="large"
          className="w-full py-3 sm:py-4 text-base sm:text-lg font-semibold"
        >
          See Prices &rang;
        </Button>
      </div>
    </section>
  );
}