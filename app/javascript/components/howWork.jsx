// app/javascript/components/howWork.jsx
import React from 'react';

export default function HowWork({ 
  city = 'Columbia',
  state = 'SC',
  className = '',
  ...props 
}) {
  const nearbyCities = [
    'Asheville', 'Greenville', 'Rock Hill',
    'Fayetteville', 'Milledgeville', 'Athens',
    'Augusta', 'Charleston', 'Summerville',
    'Statesboro', 'Pooler', 'Savannah'
  ];

  const zipCodes = [
    '46201', '46201', '46201', '46201', '46201', '46201',
    '46217', '46217', '46217', '46217', '46217', '46217'
  ];

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-green-100 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 px-5">
          <h2 className="text-4xl sm:text-4xl font-bold text-gray-700 mb-8">
            How does GreenPal Work?
          </h2>
        </div>

        {/* Main Content Card */}
        <div className="overflow-hidden mb-6">
          {/* Hero Image */}
          <div className="relative rounded-xl overflow-hidden mb-6">
            <img 
              src="/w1.png" 
              alt="Professional lawn mowing service"
              className="w-full h-55 sm:h-80 object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-2 sm:p-8">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              How long did it take you to contract a cheap lawn mower the last time? If it took you more than 
              an hour you are wasting thirty minutes of your life. GreenPal can connect you not only to the same 
              landscapers in Indianapolis, IN t
            </p>
            
            <div className="text-center">
              <button className="w-full px-8 py-3 border-2 border-gray-400 text-gray-700 rounded-full font-medium hover:border-gray-500 hover:bg-gray-50 transition-all duration-200">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div className="overflow-hidden">
          {/* Not in Columbia Header */}
          <div className="px-2 sm:p-8 text-center">
            <span className="text-[32px] sm:text-3xl font-semibold text-gray-700 mb-2">
              Not in {city}?
            </span>
            <span className="text-[32px] sm:text-2xl text-emerald-600 font-semibold">
              GreenPal also covers these nearby cities
            </span>
          </div>

          {/* Map */}
          <div className="sm:px-8">
            <div className="relative rounded-xl overflow-hidden mb-6">
              <img 
                src="/w2.png" 
                alt="Service area map"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>

          {/* Cities Grid */}
          <div className="px-6 sm:px-8 pb-8">
            <div className="grid grid-cols-3 gap-4 mb-8">
              {nearbyCities.map((cityName, index) => (
                <div key={index} className="text-center">
                  <span className="text-gray-700 font-medium">{cityName}</span>
                </div>
              ))}
            </div>

            {/* Zip Codes Section */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-gray-800 mb-6 text-center">
                GreenPal offers nearby lawn maintenance services in these {city} Zip Codes
              </h4>
              
              <div className="grid grid-cols-6 gap-4 mb-6">
                {zipCodes.map((zipCode, index) => (
                  <div key={index} className="text-center">
                    <span className={`text-sm font-medium ${index < 6 ? 'text-gray-800' : 'text-gray-400'}`}>
                      {zipCode}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Read More Button */}
            <div className="text-center">
              <button className="w-full px-8 py-3 border-2 border-gray-400 text-gray-700 rounded-full font-medium hover:border-gray-500 hover:bg-gray-50 transition-all duration-200">
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}