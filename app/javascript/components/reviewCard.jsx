import React from 'react';

export default function ReviewCard({ 
  name,
  location,
  rating,
  review,
  service,
  className = '',
  ...props 
}) {
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <div className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white ${className}`} {...props}>
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
          <span className="text-lg font-bold">{name.charAt(0)}</span>
        </div>
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-white/70 text-sm">{location}</p>
        </div>
      </div>
      
      <div className="text-yellow-400 text-lg mb-3">{stars}</div>
      
      <p className="text-white/90 mb-3 leading-relaxed">"{review}"</p>
      
      <p className="text-white/60 text-sm font-medium">Service: {service}</p>
    </div>
  );
}
