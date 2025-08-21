import React, { useState } from 'react';
import Button from './button';

export default function FindLawnSection({ 
  className = '',
  ...props 
}) {
  const [zipCode, setZipCode] = useState('');
  const [serviceType, setServiceType] = useState('');

  const services = [
    'Lawn Mowing',
    'Landscaping', 
    'Tree Service',
    'Fertilization',
    'Weed Control',
    'Irrigation',
    'Pest Control',
    'Full Service'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Finding lawn care:', { zipCode, serviceType });
  };

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
            Find Lawn Care Near You
          </h2>
          <p className="text-lg text-white/90 drop-shadow-md">
            Enter your location and service needs to get matched with top professionals in your area.
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Your Zip Code
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="Enter zip code"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/50"
                  maxLength="5"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-semibold mb-2">
                  Service Needed
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:border-white/50"
                  required
                >
                  <option value="" className="text-gray-800">Select a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service} className="text-gray-800">
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="text-center">
              <Button 
                type="submit" 
                size="large" 
                className="px-12 py-4 text-lg font-semibold"
              >
                Find Lawn Care Pros
              </Button>
            </div>
          </form>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-white/70 text-sm">
            Over 10,000+ satisfied customers • Average response time: 2 hours
          </p>
        </div>
      </div>
    </section>
  );
}
