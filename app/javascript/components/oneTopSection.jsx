// app/javascript/components/oneTopSection.jsx
import React from 'react';

export default function OneTopSection({ 
  profileImage = '/pfp.jpg',
  name = "Mikken Services Lawn Services",
  location = "Columbia, SC",
  hiredCount = 40,
  rating = 4.4,
  reviewCount = 150,
  testimonial = "We know your lawn and landscape is a major investment. And that is what my company specializes in preserving...",
  onSeePriceClick,
  className = '',
  isLastProvider = false,
  ...props 
}) {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={i < fullStars ? "text-yellow-400" : "text-gray-300"}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className={`p-2 mb-4 ${className}`} {...props}>
      {/* Provider Info */}
      <div className="flex items-start mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
          <img 
            src={profileImage} 
            alt={`${name} profile`}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1">
          <h3 className="text-gray-600 font-normal mb-1 pr-12">
            {name} in {location}
          </h3>
          <p className="text-gray-800 font-semibold mb-2 text-sm">
            Hired {hiredCount} times on GreenPal
          </p>
          
          {/* Rating */}
          <div className="items-center mb-3">
            <div className="flex text-lg mr-2">
                {renderStars(rating)}
            </div>
            <div>
                <div className="text-gray-600 text-xs">
                (overall rating {rating}/5, {reviewCount} Reviews)
                </div>
            </div>
            </div>
          
          {/* See Price Button */}
          <button
            onClick={onSeePriceClick}
            className="w-46 px-6 py-2 border-2 border-[#FF9513] text-[#FF9513] rounded-full font-medium hover:bg-orange-50 transition-all duration-200"
          >
            See Price<span className='scale-y-90 inline-block'>&rang;</span>
          </button>
        </div>
      </div>
      
      {/* Testimonial */}
      <div className="pt-0">
        <div className="relative overflow-hidden">
          <blockquote className="text-gray-700 italic mb-3 pb-2">
            {testimonial}
          </blockquote>
          {/* Vertical fade effect at end of description */}
          <div className="absolute bottom-2 left-0 w-full h-8 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"></div>
        </div>
        <button className="text-[#23AAE8] hover:text-blue-600 font-medium underline">
          Read More
        </button>
      </div>
      
      {/* Separator line at bottom - only show if not last provider */}
      {!isLastProvider && (
        <div className="border-b border-gray-200 mt-6"></div>
      )}
    </div>
  );
}