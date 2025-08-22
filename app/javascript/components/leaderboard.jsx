import React, { useState } from 'react';
import Button from './button';

export default function Leaderboard({ 
  city = 'Columbia',
  className = '',
  ...props 
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const providers = [
    {
      rank: 1,
      name: 'Landscape Solutions',
      image: '/pfp.jpg', // Placeholder for profile image
      ranking: 'Ranked #1 in Texas',
      rating: 5,
      reliabilityRating: 84,
      price: 45,
      totalEarned: 85749,
      location: 'Indianapolis, IN',
      lawnsCount: 82,
      hiredTimes: 81,
      services: [
        { name: 'Shrub Pruning', available: true, icon: '🌿' }
      ],
      additionalServices: 5,
      hasCrown: true
    },
    {
      rank: 2,
      name: 'Landscape Pro',
      image: '/pfp.jpg',
      ranking: 'Ranked #2 in Texas',
      rating: 4,
      reliabilityRating: 89,
      price: 52,
      totalEarned: 89234,
      location: 'Indianapolis, IN',
      lawnsCount: 95,
      hiredTimes: 73,
      services: [
        { name: 'Tree Trimming', available: true, icon: '🌳' }
      ],
      additionalServices: 7,
      hasCrown: false
    },
    {
      rank: 3,
      name: 'Elite Lawn Masters',
      image: '/pfp.jpg',
      ranking: 'Ranked #3 in Texas',
      rating: 4,
      reliabilityRating: 87,
      price: 48,
      totalEarned: 76543,
      location: 'Indianapolis, IN',
      lawnsCount: 78,
      hiredTimes: 65,
      services: [
        { name: 'Edging Services', available: true, icon: '✂️' }
      ],
      additionalServices: 6,
      hasCrown: false
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % providers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + providers.length) % providers.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-cyan-50 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            
            <h2 className="text-4xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
              {city} Lawn Care Companies Leaderboard
            </h2>
          </div>
        </div>

        {/* Provider Cards Carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out gap-2 sm:gap-3 pl-2 sm:pl-4 lg:pl-8"
            style={{ transform: `translateX(-${currentSlide * (270 + 8)}px)` }}
          >
            {providers.map((provider, index) => (
              <div key={index} className="flex-shrink-0" style={{ width: '270px' }}>
                <div className="bg-white rounded-lg p-4">
                  {/* Rank and Crown */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl font-bold text-gray-800">#{provider.rank}</div>
                    {provider.hasCrown && (
                      <div className="text-3xl">👑</div>
                    )}
                  </div>

                  {/* Profile Image */}
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-2 overflow-hidden">
                      <img 
                        src={provider.image} 
                        alt={provider.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="w-full h-full bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{display: 'none'}}>
                        {provider.name.charAt(0)}
                      </div>
                    </div>
                    
                    <div className="text-sm text-orange-500 font-medium">{provider.ranking}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{provider.name}</h3>
                    
                    {/* Stars */}
                    <div className="flex justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < provider.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    
                    <div className="text-sm text-gray-800 mb-4">
                      <span className="font-bold text-gray-800">{provider.reliabilityRating}%</span> Reliability Rating
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-4">
                    <span className="text-3xl font-bold text-orange-500">${provider.price}</span>
                    <span className="text-gray-800"> / Mowing</span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">💰</span>
                      <div>
                        <div className="font-bold text-gray-800">${provider.totalEarned.toLocaleString()}</div>
                        <div className="text-gray-800">earned</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">📍</span>
                      <div>
                        <div className="font-bold text-gray-800">{provider.location}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">🏠</span>
                      <div>
                        <div className="font-bold text-gray-800">{provider.lawnsCount} lawns</div>
                        <div className="text-gray-800">mowed in</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">👤</span>
                      <div>
                        <div className="font-bold text-gray-800">Hired {provider.hiredTimes}</div>
                        <div className="text-gray-800">Times</div>
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="mb-4">
                    <h4 className="font-bold text-gray-800 mb-2">Yard Maintenance Services offered</h4>
                    {provider.services.map((service, idx) => (
                      <div key={idx} className="flex items-center mb-2">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-2">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">{service.icon} {service.name}</span>
                      </div>
                    ))}
                    <div className="text-center">
                      <button className="text-orange-500 text-sm font-medium hover:underline">
                        View +{provider.additionalServices} Services
                      </button>
                    </div>
                  </div>

                  {/* See Prices Button */}
                  <Button
                    size="large"
                    className="w-full py-3 text-lg font-semibold mb-4"
                  >
                    See Prices <span className='scale-y-75 inline-block'>&rang;</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {providers.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? 'bg-gray-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* See All Button */}
        <div className="text-center mt-8">
          <button className="border-2 border-[#FF9003] text-xl bg-white text-[#FF9003] px-12 py-2 rounded-full font-semibold hover:bg-orange-50 transition-colors">
            See all Indianapolis, IN Lawn Care Companies &rang;
          </button>
        </div>
      </div>
    </section>
  );
}