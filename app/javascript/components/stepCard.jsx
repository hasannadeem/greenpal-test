import React from 'react';

export default function StepCard({ 
  step,
  title,
  description,
  icon,
  className = '',
  ...props 
}) {
  return (
    <div className={`text-center ${className}`} {...props}>
      <div className="relative mb-6">
        <div className="w-20 h-20 mx-auto bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center text-2xl text-white shadow-lg">
          {icon}
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-orange-500 rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
          {step}
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/90 leading-relaxed">{description}</p>
    </div>
  );
}

