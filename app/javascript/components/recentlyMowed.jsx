// app/javascript/components/recentlyMowed.jsx
import React, { useState } from 'react';
import Button from './button';
import Logo from './logo';

export default function RecentlyMowed({ 
  city = 'Columbus',
  state = 'OH',
  className = '',
  ...props 
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const recentJobs = [
    {
      image: '/lawnn.jpg', // placeholder for lawn image
      title: 'Yard Cutting',
      location: 'Kansas City, Missouri',
      nearLocation: 'Near Routine Yard Maintenance near Robertson',
      price: 75,
      lastMowed: '2 months ago',
      serviceFrequency: 'Weekly',
      description: 'I want the front and sides of the house mowed twice a month, the far back just once a month. I do not want the inside of the fenced back yard mowed at this time. Let me know if you have more questions.'
    },
    {
      image: '/lawnn.jpg', // placeholder for lawn image
      title: 'Yard Cutting',
      location: 'Kansas City, Missouri',
      nearLocation: 'Near Routine Yard Maintenance near Robertson',
      price: 85,
      lastMowed: '1 month ago',
      serviceFrequency: 'Bi-weekly',
      description: 'I want the front and sides of the house mowed twice a month, the far back just once a month. I do not want the inside of the fenced back yard mowed at this time. Let me know if you have more questions.'
    },
    {
      image: '/lawnn.jpg', // placeholder for lawn image
      title: 'Yard Cutting',
      location: 'Dallas, Texas',
      nearLocation: 'Near Premium Lawn Care near Downtown',
      price: 65,
      lastMowed: '3 weeks ago',
      serviceFrequency: 'Monthly',
      description: 'Looking for reliable lawn maintenance for my backyard and front garden area. Need someone who can handle both mowing and basic trimming services on a regular basis.'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % recentJobs.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + recentJobs.length) % recentJobs.length);
  };

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 px-8">
          <h2 className="text-4xl sm:text-4xl font-bold text-gray-800 mb-2 leading-tight">
            Recent lawns mowed in {city}, {state}
          </h2>
          <p className="text-base text-gray-600 px-8">
            by GreenPal's community of lawn care pros
          </p>
        </div>

        {/* Carousel with Peek Effect */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out gap-2 sm:gap-3 pl-2 sm:pl-4 lg:pl-8"
            style={{ transform: `translateX(-${currentSlide * (270 + 8)}px)` }}
          >
            {recentJobs.map((job, index) => (
              <div key={index} className="flex-shrink-0" style={{ width: '270px' }}>
                <div className="space-y-4">
                  {/* Separate Rounded Image with Price Badge */}
                  <div className="relative">
                    <img 
                      src={job.image} 
                      alt={`${job.title} in ${job.location}`}
                      className="w-full h-48 object-cover rounded-2xl"
                    />
                    {/* Logo Overlay */}
                    <div className="absolute top-4 left-4">
                      <Logo 
                        alt="GreenPal Logo"
                        width="12"
                        height="8"
                        className="filter brightness-0 invert w-24 h-16"
                      />
                    </div>
                    {/* Price Badge */}
                    <div className="absolute top-0 right-2">
                      <div className="relative">
                        <img 
                          src="/rb.png" 
                          alt="Price badge"
                          className="w-20 h-16 object-contain"
                        />
                        <div className="absolute inset-0 flex items-center justify-center text-white text-center">
                          <div>
                            <div className="text-sm font-bold drop-shadow-lg">${job.price}</div>
                            <div className="text-[10px] drop-shadow-lg">/mowing</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Section - No Card Background */}
                  <div className="space-y-3">
                    {/* Title and Location */}
                    <h3 className="text-xl font-bold text-gray-800">
                      {job.title} — {job.location}
                    </h3>
                    <p className="text-gray-600 text-sm flex items-start">
                      <svg className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span>{job.nearLocation}</span>
                    </p>

                    {/* Job Details */}
                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <span className="text-[#8FB742] font-semibold mr-3 text-lg">$</span>
                        <span className="text-gray-700">
                          <strong>Price:</strong> ${job.price} per cut
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-4 h-4 bg-[#8FB742] rounded-full mr-2"></div>
                        <span className="text-gray-700">
                          <strong>Last Mowed:</strong> {job.lastMowed}
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <svg className="w-4 h-4 text-[#8FB742] mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">
                          <strong>Service Frequency:</strong> {job.serviceFrequency}
                        </span>
                      </div>
                    </div>

                    {/* Description Bubble */}
                    <div className="bg-gray-100 rounded-2xl p-4 relative">
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {job.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 space-x-2 p-4">
            {recentJobs.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <Button
              size="large"
              className="w-full py-4 text-lg font-semibold"
            >
              See Prices &rang;
        </Button>
      </div>
    </section>
  );
}