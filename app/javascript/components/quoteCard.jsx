// app/javascript/components/quoteCard.jsx
import React, { useState } from 'react';

export default function QuoteCard({ 
  className = '',
  ...props 
}) {
  const [currentCard, setCurrentCard] = useState(0);
  
  const cardData = [
    {
      profileImage: '/pfp.jpg',
      isAvailable: true,
      companyName: "Green Lawn Care",
      rating: 4.8,
      reviewCount: 5109,
      price: 75,
      priceLabel: "/mowing",
      avgPriceText: "Avg. Price:"
    },
    {
      profileImage: '/pfp.jpg',
      isAvailable: true,
      companyName: "Pro Mowing Services",
      rating: 4.9,
      reviewCount: 3244,
      price: 85,
      priceLabel: "/mowing",
      avgPriceText: "Avg. Price:"
    },
    {
      profileImage: '/pfp.jpg',
      isAvailable: true,
      companyName: "Elite Yard Services",
      rating: 4.7,
      reviewCount: 2856,
      price: 65,
      priceLabel: "/mowing",
      avgPriceText: "Avg. Price:"
    }
  ];

  const handleSwipe = (direction) => {
    if (direction === 'left' && currentCard < cardData.length - 1) {
      setCurrentCard(currentCard + 1);
    } else if (direction === 'right' && currentCard > 0) {
      setCurrentCard(currentCard - 1);
    }
  };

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

  const SingleCard = ({ data, onSeePriceClick }) => {
    const { profileImage, isAvailable, companyName, rating, reviewCount, price, priceLabel, avgPriceText } = data;
    
    return (
      <div className="bg-white rounded-2xl p-3 shadow-lg max-w-sm mx-auto relative">
        {/* Price Badge with RB Image */}
        <div className="absolute -top-2 -right-2 z-10">
          <div className="relative">
            <img 
              src="/rb.png" 
              alt="Price badge"
              className="w-24 h-20 object-contain"
            />
            <div className="absolute inset-0 flex items-center justify-center text-white text-center">
              <div>
                <div className="text-xs font-bold drop-shadow-lg">${price}</div>
                <div className="text-[10px] drop-shadow-lg">{priceLabel}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content - Image left, content right */}
        <div className="flex items-start">
          {/* Profile Image - Left side only */}
          <div className="w-12 h-12 rounded-full overflow-hidden mr-3 flex-shrink-0">
            <img 
              src={profileImage} 
              alt={`${companyName} profile`}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* All content on right */}
          <div className="flex-1">
            {/* Availability Status */}
            <div className="flex items-center mb-0.5">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-1.5 flex items-center justify-center">
                <span className="text-white text-[8px] font-bold">✓</span>
              </div>
              <span className="text-gray-500 text-xs font-medium">
                {isAvailable ? 'Available' : 'Unavailable'}
              </span>
            </div>
            
            {/* Company Name */}
            <h3 className="text-lg font-semibold text-gray-800 mb-0.5">{companyName}</h3>
            {/* Rating - Directly beneath company name */}
            <div className="flex items-center mb-1">
              <div className="flex text-sm mr-1.5">
                {renderStars(rating)}
              </div>
              <span className="text-gray-600 text-[10px]">
                ({rating}/5, {reviewCount.toLocaleString()} Reviews)
              </span>
            </div>
            
            {/* Price Info */}
            <div className="mb-1">
              <span className="text-green-400 font-semibold text-sm">$ </span>
              <span className="text-black font-medium text-xs">{avgPriceText} </span>
              <span className="text-gray-500 text-xs">${price} per cut</span>
            </div>
            
            {/* See Price Button - Smaller */}
            <button
              onClick={onSeePriceClick}
              className="py-1.5 px-4 border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 text-xs"
            >
              See Price
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`relative ${className}`} {...props}>
      {/* Swipeable Container with Peek */}
      <div className="relative overflow-hidden">
        {/* Slider container - extends to full width on right */}
        <div 
          className="flex transition-transform duration-300 ease-in-out gap-3 pl-4 sm:pl-6 lg:pl-8"
          style={{ transform: `translateX(-${currentCard * (280 + 12)}px)` }}
        >
          {cardData.map((data, index) => (
            <div key={index} className="flex-shrink-0" style={{ width: '280px' }}>
              <SingleCard data={data} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Dots */}
      <div className="flex justify-center mt-4 space-x-2">
        {cardData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentCard(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              currentCard === index ? 'bg-orange-400' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}