import React, { useState } from 'react';
import Button from './button';

export default function InstantQuote({ 
  className = '',
  ...props 
}) {
  const [zipCode, setZipCode] = useState('10155');
  const [grassHeight, setGrassHeight] = useState('Less than 10" tall');
  const [frequency, setFrequency] = useState('Every Week');
  const [estimatedPrice, setEstimatedPrice] = useState(48.00);

  const grassHeightOptions = [
    'Less than 10" tall',
    '10"-15" tall',
    '15"-20" tall',
    'More than 20" tall'
  ];

  const frequencyOptions = [
    'Every Week',
    'Every 2 Weeks',
    'Every 3 Weeks',
    'Monthly',
    'One-time only'
  ];

  const handleGrassHeightChange = (value) => {
    setGrassHeight(value);
    // Update price based on grass height
    let basePrice = 48;
    if (value.includes('10"-15"')) basePrice = 55;
    else if (value.includes('15"-20"')) basePrice = 65;
    else if (value.includes('More than 20"')) basePrice = 75;
    
    setEstimatedPrice(basePrice);
  };

  const handleFrequencyChange = (value) => {
    setFrequency(value);
    // Price adjustments based on frequency could be added here
  };

  return (
    <section className={`py-6 sm:py-1 lg:py-2 px-2 sm:px-6 lg:px-8 bg-stone-100 ${className}`} {...props}>
      <div className="max-w-md mx-auto">
        <div className="overflow-hidden">
          {/* Header */}
          <div className="p-6 text-center">
            <h2 className="text-4xl sm:text-3xl font-bold text-gray-800 mb-2">
              Get an Instant Lawn Mowing Quote –
            </h2>
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              Columbia, SC
            </h3>
            <p className="text-gray-600 text-medium px-6">
              Let AI estimate your lawn care price based on local data
            </p>
          </div>
        <div className="px-3 mb-4">
          {/* Map Section with Zip Code */}
          <div className="relative h-24 bg-gray-100">
                {/* Placeholder for map - you would integrate with Google Maps or similar */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center rounded-2xl">
                <div className="text-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-1">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 40 40">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    </div>
                    <div className="text-xs text-gray-600">Columbia, SC</div>
                </div>
                </div>
                
                {/* Zip Code Input - Inline */}
                <div className="absolute top-2 left-2 right-2">
                <div className="bg-white rounded-lg p-2 shadow-md flex items-center space-x-2">
                    <label className="text-sm text-gray-600 whitespace-nowrap">Zip Code:</label>
                    <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="flex-1 text-sm font-semibold text-gray-800 bg-transparent border-none outline-none"
                    maxLength="5"
                    />
                </div>
                </div>
          </div>

          {/* Form Fields */}
          <div className="p-0 space-y-4">
            {/* Grass Height */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                How tall is your grass?
              </label>
              <div className="relative">
                <select
                  value={grassHeight}
                  onChange={(e) => handleGrassHeightChange(e.target.value)}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-700 bg-white appearance-none cursor-pointer focus:border-orange-400 focus:outline-none"
                >
                  {grassHeightOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                How often are you wanting mowing
              </label>
              <div className="relative">
                <select
                  value={frequency}
                  onChange={(e) => handleFrequencyChange(e.target.value)}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-700 bg-white appearance-none cursor-pointer focus:border-orange-400 focus:outline-none"
                >
                  {frequencyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Price Estimate */}
            <div className="bg-green-100 rounded-lg p-3 text-center">
              <div className="text-3xl font-bold text-gray-800 mb-1">
                ${estimatedPrice.toFixed(2)}/cut
              </div>
              <div className="text-sm text-gray-600 mb-1">
                Estimated Price for Columbia, SC:
              </div>
              <div className="text-xs text-gray-500">
                Based on average lawn size, {frequency.toLowerCase()} mowing
              </div>
            </div>

            {/* See Prices Button */}
            <Button
              size="large"
              className="w-full py-4 text-lg font-semibold"
              //onClick={() => console.log('See Prices clicked', { zipCode, grassHeight, frequency, estimatedPrice })}
            >
              See Prices &rang;
            </Button>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
