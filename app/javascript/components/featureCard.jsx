import React from 'react';

export default function FeatureCard({ 
  icon,
  title,
  description,
  className = '',
  ...props 
}) {
  return (
    <div className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 text-center hover:bg-white/20 transition-all duration-300 ${className}`} {...props}>
      <div className="text-4xl sm:text-5xl mb-4">{icon}</div>
      <h3 className="text-lg sm:text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-sm sm:text-base text-white/90 leading-relaxed">{description}</p>
    </div>
  );
}