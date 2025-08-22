import React, { useState } from 'react';

export default function Reviews({ 
  className = '',
  ...props 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Most Relevant');

  const filterTags = [
    { name: 'Lawn', count: 6 },
    { name: 'Landscaping', count: 2 },
    { name: 'Garden', count: 2 },
    { name: 'Removal', count: 2 },
    { name: 'Plant', count: 2 },
    { name: 'Yard', count: 1 },
    { name: 'Weeds', count: 1 }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Family Cox',
      avatar: 'FC',
      date: 'May 21, 2025',
      rating: 5,
      location: 'Nashville, TN 37220',
      service: 'Near Lawn Cutting near Talbot\'s Corner',
      text: 'They did great, I love Mercury Greens they always do such a detailed job.',
      verified: true
    },
    {
      id: 2,
      name: 'Stacy Miller',
      avatar: 'SM',
      date: 'May 21, 2025',
      rating: 5,
      location: 'Nashville, TN 37220',
      service: 'Near Lawn Cutting near Talbot\'s Corner',
      text: 'They did great, I love Mercury Greens they always do such a detailed job.',
      verified: true
    },
    {
      id: 3,
      name: 'Alex Doe',
      avatar: 'AD',
      date: 'May 21, 2025',
      rating: 5,
      location: 'Nashville, TN 37220',
      service: 'Near Lawn Cutting near Talbot\'s Corner',
      text: 'They did great, I love Mercury Greens they always do such a detailed job.',
      verified: true
    },
    {
      id: 4,
      name: 'Michael Rogers',
      avatar: 'MR',
      date: 'May 21, 2025',
      rating: 5,
      location: 'Nashville, TN 37220',
      service: 'Near Lawn Cutting near Talbot\'s Corner',
      text: 'They did great, I love Mercury Greens they always do such a detailed job.',
      verified: true
    },
    {
      id: 5,
      name: 'Lucian Radu',
      avatar: 'LR',
      date: 'May 21, 2025',
      rating: 5,
      location: 'Nashville, TN 37220',
      service: 'Near Lawn Cutting near Talbot\'s Corner',
      text: 'They did great, I love Mercury Greens they always do such a detailed job.',
      verified: true
    }
  ];

  const renderStars = (rating, size = 'small') => {
    const starSize = size === 'large' ? 'w-6 h-6' : 'w-5 h-5';
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`${starSize} ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className={`pt-6 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white ${className}`} {...props}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl sm:text-3xl font-bold text-gray-800 mb-4 leading-tight px-8">
            Here is what other GreenPal users have to say as of July 2025
          </h2>
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center mr-2">
              {renderStars(4)}
            </div>
            <span className="text-sky-400 font-medium">(4,940 reviews)</span>
          </div>

          {/* Search Input */}
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search Reviews"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="mb-6">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option>Most Relevant</option>
              <option>Most Recent</option>
              <option>Highest Rated</option>
              <option>Lowest Rated</option>
            </select>
          </div>

          {/* Filter Tags */}
          <div className="mb-8 text-left">
            <p className="text-sm text-gray-600 mb-3 text-left">Read reviews that mention:</p>
            <div className="flex flex-wrap gap-2">
              {filterTags.map((tag, index) => (
                <button
                  key={index}
                  className="px-3 py-1 bg-white text-sky-400 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors"
                >
                  {tag.name} • {tag.count}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List with Overlay */}
        <div className="relative">
          <div className="space-y-6 mb-8">
            {reviews.map((review, index) => (
              <div key={review.id}>
                {/* Line break before each review */}
                <div className="border-b border-gray-200 mb-6"></div>
                
                <div className="pb-6">
                  {/* Stars */}
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">
                      {renderStars(review.rating, 'large')}
                    </div>
                    {review.verified && (
                      <div className="flex items-center text-green-600 text-sm">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified by GreenPal
                      </div>
                    )}
                  </div>

                  {/* Location and Service */}
                  <div className="flex items-center text-sm text-gray-600 mb-1">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {review.location}
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    {review.service}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-800 mb-3">
                    {review.text}
                  </p>

                  {/* User Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold mr-3">
                        {review.avatar}
                      </div>
                      <div className="font-bold text-gray-800">{review.name}</div>
                    </div>
                    <div className="text-sm text-gray-400">{review.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Seamless fade overlay with centered button */}
          <div className="absolute -bottom-2 left-0 right-0 h-35">
            {/* Multiple gradient layers for seamless effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 via-white/30 via-white/10 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent"></div>
            
            <div className="relative z-10 flex justify-center items-end h-full pb-4">
              <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-all duration-200 bg-white/95 backdrop-blur-sm shadow-sm">
                Read More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}