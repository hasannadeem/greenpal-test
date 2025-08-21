import React from 'react';

export default function ProviderCard({ 
  name,
  location,
  rating,
  reviewCount,
  specialties,
  price,
  image,
  className = '',
  ...props 
}) {
  const stars = '★'.repeat(Math.floor(rating)) + (rating % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));

  return (
    <div className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white hover:bg-white/20 transition-all duration-300 ${className}`} {...props}>
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4">
          <span className="text-xl font-bold">{name.charAt(0)}</span>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">{name}</h3>
          <p className="text-white/70 text-sm">{location}</p>
          <div className="flex items-center mt-1">
            <span className="text-yellow-400 text-sm mr-2">{stars}</span>
            <span className="text-white/70 text-sm">({reviewCount} reviews)</span>
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-white/90 text-sm mb-2">Specialties:</p>
        <div className="flex flex-wrap gap-2">
          {specialties.map((specialty, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white/20 rounded-full text-xs"
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-white/70 text-sm">Starting at</span>
        <span className="text-xl font-bold text-orange-400">${price}</span>
      </div>
    </div>
  );
}
