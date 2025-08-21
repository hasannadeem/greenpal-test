import React from 'react';

const HowRank = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 px-3">
      <div className="max-w-2xl text-center">
        {/* Header with images */}
        <div className="flex justify-center items-center mb-2 space-x-8">
          <img 
            src="/lmm.png" 
            alt="LM Logo" 
            className="w-64 h-64 object-contain"
          />
        </div>

        {/* Main heading */}
        <div className="px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          <span className="text-gray-700">How the GreenPal</span>{' '}
          <span className="text-orange-500">network ranks</span>{' '}
          <span className="text-gray-700">lawn & landscape companies</span>
        </h2>
        </div>

        {/* Description text */}
        <p className="text-small text-gray-600 leading-relaxed max-w-xl mx-auto mb-8 px-6">
          Each week, thousands of customers across the U.S. trust our network of professional 
          landscapers. In Columbus, GA, we evaluate lawn care companies based on five key 
          performance areas: customer satisfaction, service quality, punctuality, job volume, and 
          responsiveness. This approach helps us identify and highlight the top-performing lawn 
          mowing services in the area
        </p>
      </div>
    </div>
  );
};

export default HowRank;