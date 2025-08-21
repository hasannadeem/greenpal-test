import React from 'react';
import CircImage from './circImage';

export default function LocalServices({ 
  city = 'Indianapolis',
  state = 'Indiana',
  className = '',
  ...props 
}) {
  const benefits = [
    {
      image: '/bg.png', // placeholder image
      title: 'Get free quotes'
    },
    {
      image: '/bg.png', // placeholder image
      title: 'Read their reviews and choose with confidence'
    },
    {
      image: '/bg.png', // placeholder image
      title: 'Hire with ease & relax'
    }
  ];

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#8ebf40] to-[#43a043] relative ${className}`} {...props}>
      <div className="relative max-w-md mx-auto text-center">
        {/* Header */}
        <h2 className="text-[32px] sm:text-3xl lg:text-4xl font-semibold text-white mb-12 leading-tight tracking-wide px-8">
          Local lawn mowing services in {city} {state} compete for your lawn
        </h2>

        {/* Benefits */}
        <div className="space-y-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Image */}
              <div className="mb-1">
                <CircImage 
                  src={benefit.image}
                  alt={benefit.title}
                  size="medium"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-[20px] sm:text-2xl font-normal text-white leading-relaxed max-w-xs px-10 tracking-wide">
                {benefit.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}