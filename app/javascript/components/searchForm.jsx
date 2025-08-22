import React, { useState } from 'react';
import Button from './button';

export default function SearchForm({ 
  onSubmit,
  className = '',
  ...props 
}) {
  const [zipCode, setZipCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(zipCode);
    }
  };

  return (
    <div className={`w-full max-w-md mx-auto mb-8 sm:mb-12 ${className}`} {...props}>
      <p className="text-[16px] text-white/90 sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto drop-shadow-md leading-relaxed px-4 mt-2 mb-2 pl-9">
      Book your grass cuting in 60 seconds &#x2935;
      </p>
      <form onSubmit={handleSubmit} className="space-y-4 px-4">
        <div className="relative">
        <input
            type="text"
            placeholder="Enter your house address"
            value={zipCode}
            onChange={(e) => setZipCode(e.target.value)}
            className="w-full px-8 py-4 sm:px-6 sm:py-4 text-lg sm:text-lg rounded-full border border-orange-400 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200 text-center"
            maxLength="50"
          />
        </div>
        <Button
          type="submit"
          size="large"
          className="w-full py-3 sm:py-4 text-base sm:text-lg font-semibold"
        >
          See Prices <span className='scale-y-75 inline-block'>&rang;</span>
        </Button>
        <p className="text-[20px] font-semibold text-white/90 sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto drop-shadow-md leading-relaxed px-4 mt-2 mb-0 pl-9">
          Get a free instant quote &#x2935;
        </p>
      </form>
    </div>
  );
}