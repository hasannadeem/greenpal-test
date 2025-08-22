import React, { useState } from 'react';
import Button from './button';

export default function MowingFrequency({ 
  className = '',
  ...props 
}) {
  const [selectedOption, setSelectedOption] = useState('recurring');

  const features = [
    { name: 'Mowing', oneTime: true, recurring: true },
    { name: 'String trimming', oneTime: true, recurring: true },
    { name: 'Clearing grass clippings from hard surfaces', oneTime: true, recurring: true },
    { name: 'Picture receipt', oneTime: true, recurring: true },
    { name: 'Outstanding customer service', oneTime: true, recurring: true },
    { name: 'Maintaining edge along driveway & sidewalks', oneTime: false, recurring: true },
    { name: 'Keep the same lawn service each time', oneTime: false, recurring: true },
    { name: 'Easy skip & pause feature', oneTime: false, recurring: true },
    { name: 'Locked in pricing all season', oneTime: false, recurring: true }
  ];

  return (
    <section className={`pt-6 sm:py-16 lg:py-20 px-0 sm:px-6 lg:px-8 bg-white ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-4xl font-bold text-gray-700 mb-4">
            Pick Your Mowing Frequency
          </h2>
          <p className="text-lg text-gray-600">
            The GreenPal community provides
          </p>
        </div>

        {/* Service Options */}
        <div className="relative mb-8">
          {/* One-Time Cuts - Top */}
          <div className="bg-orange-50 w-full p-4">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-[#FF9003] rounded-full flex items-center justify-center text-white font-bold text-2xl mr-6 flex-shrink-0">
                1×
              </div>
              <div>
                <h3 className="text-large font-extrabold text-gray-800 mb-2">One-Time Cuts</h3>
                <p className="text-gray-500 text-sm mb-5">
                  Great for anyone looking to take a break from mowing their lawn.
                </p>
              </div>
            </div>
          </div>

          {/* Recurring Service - Bottom */}
          <div className="bg-green-50 p-4 w-full">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white mr-6 flex-shrink-0">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-large font-extrabold text-gray-800 mb-2 mt-5">Recurring Service</h3>
                <p className="text-gray-500 text-sm">
                  Perfect for those in need of weekly, bi-weekly or monthly cuts.
                </p>
              </div>
            </div>
          </div>

          {/* OR Circle Overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-6 h-6 bg-white border-0 rounded-full flex items-center justify-center shadow-md">
              <span className="text-gray-600 font-medium text-xs">or</span>
            </div>
          </div>
        </div>

        {/* Features Comparison Table */}
        <div className="bg-white overflow-hidden mb-8 mt-0">
          {/* Table Header */}
          <div className="bg-white px-4 py-3">
            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-2 text-gray-800 font-bold text-sm">Include</div>
              <div className="text-gray-800 font-bold text-center text-sm">One-Time Cuts</div>
              <div className="text-gray-800 font-bold text-center text-sm">Recurring Service</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="px-4">
            {features.map((feature, index) => (
              <div key={index} className="grid grid-cols-4 gap-2 items-center py-3 border-b border-gray-100 last:border-b-0">
               <div className="col-span-2 text-gray-700 text-xs">{feature.name}</div>
                <div className="text-center">
                  {feature.oneTime ? (
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-4 h-4 bg-gray-300 rounded-full mx-auto"></div>
                  )}
                </div>
                <div className="text-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Banner */}
        <div className="text-center mb-8">
          <p className="text-gray-700 text-xl mb-0">
            Weekly customers save
          </p>
          <p className="text-orange-400 font-extrabold text-xl scale-y-90">
            up to 30%
          </p>
        </div>
      </div>
    </section>
  );
}