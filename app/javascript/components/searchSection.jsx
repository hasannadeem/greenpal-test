// app/javascript/components/searchSection.jsx
import React, { useState, useEffect } from 'react';

export default function SearchSection({ 
  onSearch,
  className = '',
  ...props 
}) {
  const [searchValue, setSearchValue] = useState('');
  const [searchState, setSearchState] = useState('initial'); // 'initial', 'loading', 'results', 'no-results'
  const [searchResults, setSearchResults] = useState([]);

  // Dummy data for demonstration
  const dummyProviders = [
    {
      id: 1,
      name: 'Green Lawn Care',
      avatar: '/pfp.jpg',
      rating: 4.8,
      reviewCount: 5109,
      location: 'Nashville, TN 37220',
      homesServed: 22,
      testimonial: 'I love Mercury Greens they always do such a detailed job.',
      date: 'Aug 8, 2025',
      verified: true
    },
    {
      id: 2,
      name: 'Pro Mowing Services',
      avatar: '/pfp.jpg',
      rating: 4.9,
      reviewCount: 3244,
      location: 'Nashville, TN 37220',
      homesServed: 18,
      testimonial: 'Excellent service and attention to detail. Highly recommended!',
      date: 'Aug 10, 2025',
      verified: true
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  const handleSearch = () => {
    if (!searchValue.trim()) return;
    
    setSearchState('loading');
    
    // Simulate API call delay
    setTimeout(() => {
      const searchTerm = searchValue.toLowerCase().trim();
      
      // Show results for specific searches
      if (searchTerm.includes('green') || searchTerm === '37220') {
        setSearchResults(dummyProviders);
        setSearchState('results');
      } else if (searchTerm.includes('pro') || searchTerm.includes('mowing') || searchTerm.includes('lawn')) {
        setSearchResults(dummyProviders.slice(0, 1));
        setSearchState('results');
      } else if (searchTerm === '45378' || searchTerm === '12345') {
        setSearchResults([]);
        setSearchState('no-results');
      } else {
        // For gibberish/unknown searches, show no results
        setSearchResults([]);
        setSearchState('no-results');
      }
    }, 1500);

    if (onSearch) {
      onSearch(searchValue);
    }
  };

  const clearSearch = () => {
    setSearchValue('');
    setSearchResults([]);
    // Don't reset to initial state, stay in search mode
  };

  const cancelSearch = () => {
    setSearchValue('');
    setSearchState('initial');
    setSearchResults([]);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-6 h-6 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const SkeletonCard = () => (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse"></div>
        <div className="flex-1 space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="w-48 h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
            ))}
            <div className="w-24 h-4 bg-gray-200 rounded animate-pulse ml-2"></div>
          </div>
          <div className="w-40 h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-full h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
      <div className="w-full h-12 bg-gray-200 rounded-full animate-pulse mt-6"></div>
    </div>
  );

  return (
    <section className={`${searchState === 'initial' ? 'py-6' : 'py-8'} px-4 sm:px-6 lg:px-8 bg-sky-100 ${searchState !== 'initial' ? 'min-h-screen' : ''} ${className}`} {...props}>
      <div className={`mx-auto text-center ${searchState === 'initial' ? 'max-w-4xl' : 'max-w-2xl'}`}>
        
        {/* Initial State Content */}
        {searchState === 'initial' && (
          <>
            {/* Breadcrumb */}
            <div className="mb-6 text-left">
              <p className="text-xs text-gray-400 mx-5">
                <span className="text-[#5EC0EF] hover:text-blue-500 cursor-pointer">GreenPal</span>
                <span className="mx-1">&gt;</span>
                <span className="text-[#5EC0EF] hover:text-blue-500 cursor-pointer">Ohio</span>
                <span className="mx-1">&gt;</span>
                <span className="text-gray-600">Columbus Lawn Care</span>
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 mb-2 leading-tight">
              Find Trusted Lawn Care Pros Instantly
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
              Search by Name or Zip Code. Easy booking in seconds
            </p>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by Name or Zip Code"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 text-base border-2 border-gray-300 rounded-2xl bg-sky-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                />
              </div>
            </form>
          </>
        )}

        {/* Search Results State Content */}
        {searchState !== 'initial' && (
          <>
            {/* Search Header */}
            <h2 className="text-lg font-medium text-gray-600 mb-6 text-left">
              Search by Name or Zip Code.
            </h2>

            {/* Search Bar with Cancel Button Outside */}
            <div className="flex items-center gap-4 max-w-2xl mx-auto px-6 mb-6">
              <form onSubmit={handleSubmit} className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search by Name or Zip Code"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="w-full pl-14 pr-12 py-4 text-base border-2 border-gray-300 rounded-2xl bg-sky-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                  />
                  {searchValue && (
                    <button 
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-white text-sm hover:bg-gray-500 transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
              </form>
              <button 
                type="button"
                onClick={cancelSearch}
                className="text-gray-600 hover:text-gray-800 px-3 py-2 font-medium"
              >
                Cancel
              </button>
            </div>
          </>
        )}

        {/* Loading State */}
        {searchState === 'loading' && (
          <>
            <p className="text-center text-gray-600 mb-6">
              Searching for vendors near {searchValue}...
            </p>
            <div className="space-y-4">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </>
        )}

        {/* Results State */}
        {searchState === 'results' && (
          <>
            <p className="text-center text-gray-600 mb-6">
              {searchResults.length} lawn pros found near you
            </p>
            <div className="space-y-4">
              {searchResults.map((provider) => (
                <div key={provider.id} className="bg-white rounded-2xl p-4 shadow-sm">
                  {/* Content Container */}
                  <div className="flex items-start gap-3 mb-4">
                    {/* Avatar - smaller */}
                    <img 
                      src={provider.avatar} 
                      alt={provider.name}
                      className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                    />
                    
                    {/* Content */}
                    <div className="flex-1">
                      {/* Verified Badge with icon inline */}
                      <div className="flex items-center gap-1 mb-1">
                        <svg className="w-4 h-4 text-[#8FB742] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-[#8FB742] text-sm font-medium">Verified by GreenPal</span>
                      </div>
                      
                      {/* Name - aligned properly */}
                      <h3 className="text-xl font-bold text-gray-900 mb-1 text-left">{provider.name}</h3>
                      
                      {/* Rating - all in one line */}
                      <div className="flex items-center gap-1 mb-2 flex-wrap">
                        <div className="flex">
                          {renderStars(provider.rating)}
                        </div>
                        <span className="text-gray-600 text-xs whitespace-nowrap">
                          ({provider.rating}/{provider.reviewCount.toLocaleString()} Reviews)
                        </span>
                      </div>
                      
                      {/* Location with icon inline */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700 text-sm">{provider.location}</span>
                      </div>
                      
                      {/* Homes Served Badge */}
                      <div className="mb-2 flex justify-start">
                        <span className="inline-block bg-gray-100 px-3 py-1.5 rounded-lg text-gray-600 text-sm font-medium">
                          Serving {provider.homesServed} homes near you
                        </span>
                      </div>
                      
                      {/* Testimonial */}
                      <p className="text-gray-700 text-sm leading-relaxed mb-2 text-left">
                        {provider.testimonial}
                      </p>
                      
                      {/* Date */}
                      <p className="text-gray-500 text-xs text-left">{provider.date}</p>
                    </div>
                  </div>
                  
                  {/* Button */}
                  <button className="w-full bg-[#8FB742] hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full transition-colors">
                    Get Instant Price <span className='ml-1'>&rsaquo;</span>
                  </button>
                </div>
              ))}
            </div>
          </>
        )}


        {/* No Results State */}
        {searchState === 'no-results' && (
          <div className="text-center py-12">
            <div className="mb-8">
              <img 
                src="/nr.png" 
                alt="No results found"
                className="w-32 h-32 mx-auto mb-6 rounded-full"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">No Result Found</h3>
            <p className="text-gray-600 mb-2">No lawn pros found near you.</p>
            <p className="text-gray-600">Try another ZIP code.</p>
          </div>
        )}
      </div>
    </section>
  );
}
