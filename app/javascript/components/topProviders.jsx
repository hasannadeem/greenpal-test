import React from 'react';
import OneTopSection from './oneTopSection';

export default function TopProviders({ 
  className = '',
  ...props 
}) {
  const providers = [
    {
      profileImage: '/pfp.jpg',
      name: "Mikken Services Lawn Services",
      location: "Columbia, SC",
      hiredCount: 40,
      rating: 4.4,
      reviewCount: 150,
      testimonial: "We know your lawn and landscape is a major investment. And that is what my company specializes in preserving..."
    },
    {
      profileImage: '/pfp.jpg',
      name: "Mikken Services Lawn Services", 
      location: "Columbia, SC",
      hiredCount: 40,
      rating: 4.4,
      reviewCount: 150,
      testimonial: "We know your lawn and landscape is a major investment. And that is what my company specializes in preserving..."
    }
  ];

  return (
    <section className={`pt-16 pb-4 sm:py-16 lg:py-20 px-0 sm:px-0 lg:px-8 bg-white ${className}`} {...props}>
      <div className="max-w-4xl mx-0 tracking-wide">
        {/* Header */}
        <div className="text-center mb-12 px-4">
          <h2 className="text-4xl sm:text-4xl font-bold text-gray-800 mb-4">
            Top Rated Lawn Mowing Service Providers in Columbus, OH
          </h2>
        </div>
        
        {/* Provider Cards */}
        <div className="px-1">
          {providers.map((provider, index) => (
            <OneTopSection
              key={index}
              {...provider}
              isLastProvider={index === providers.length - 1}
              //onSeePriceClick={() => console.log(`See price for ${provider.name}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}