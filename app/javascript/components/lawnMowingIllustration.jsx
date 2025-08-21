import React from 'react';

export default function LawnMowingIllustration({ className = '' }) {
  return (
    <div className={`relative w-full h-48 bg-gradient-to-b from-blue-200 to-green-300 rounded-2xl overflow-hidden ${className}`}>
      {/* Sky background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-200 via-blue-100 to-green-200"></div>
      
      {/* Background hills */}
      <div className="absolute bottom-0 w-full">
        <svg viewBox="0 0 400 120" className="w-full h-24">
          {/* Rolling hills */}
          <path d="M0,120 Q100,60 200,80 T400,70 L400,120 Z" fill="#86efac" />
          <path d="M0,120 Q150,50 300,75 T400,65 L400,120 Z" fill="#65a30d" opacity="0.7" />
        </svg>
      </div>
      
      {/* Trees */}
      <div className="absolute bottom-8 left-8">
        <svg width="24" height="32" viewBox="0 0 24 32">
          {/* Tree trunk */}
          <rect x="10" y="20" width="4" height="12" fill="#8b4513" />
          {/* Tree foliage */}
          <circle cx="12" cy="16" r="8" fill="#22c55e" />
          <circle cx="12" cy="12" r="6" fill="#16a34a" />
        </svg>
      </div>
      
      <div className="absolute bottom-8 right-8">
        <svg width="20" height="28" viewBox="0 0 20 28">
          <rect x="8" y="18" width="4" height="10" fill="#8b4513" />
          <circle cx="10" cy="14" r="6" fill="#22c55e" />
          <circle cx="10" cy="10" r="4" fill="#16a34a" />
        </svg>
      </div>
      
      {/* Grass texture */}
      <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-green-500 to-transparent opacity-60"></div>
      
      {/* Lawn mower and person */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        {/* Mower body */}
        <svg width="60" height="30" viewBox="0 0 60 30" className="relative z-10">
          {/* Mower deck - red */}
          <rect x="5" y="10" width="40" height="12" rx="2" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          {/* Wheels */}
          <circle cx="12" cy="25" r="4" fill="#374151" stroke="#111827" strokeWidth="1" />
          <circle cx="38" cy="25" r="4" fill="#374151" stroke="#111827" strokeWidth="1" />
          {/* Engine */}
          <rect x="15" y="5" width="15" height="8" rx="1" fill="#6b7280" stroke="#374151" strokeWidth="1" />
          {/* Handlebar */}
          <line x1="25" y1="5" x2="25" y2="-5" stroke="#374151" strokeWidth="2" />
          <line x1="20" y1="-5" x2="30" y2="-5" stroke="#374151" strokeWidth="2" />
        </svg>
        
        {/* Person */}
        <div className="absolute -top-8 left-6">
          <svg width="24" height="32" viewBox="0 0 24 32">
            {/* Head */}
            <circle cx="12" cy="8" r="4" fill="#fbbf24" />
            {/* Body */}
            <rect x="8" y="12" width="8" height="12" fill="#3b82f6" />
            {/* Arms */}
            <rect x="4" y="14" width="4" height="8" fill="#fbbf24" />
            <rect x="16" y="14" width="4" height="8" fill="#fbbf24" />
            {/* Legs */}
            <rect x="9" y="24" width="3" height="8" fill="#1f2937" />
            <rect x="12" y="24" width="3" height="8" fill="#1f2937" />
          </svg>
        </div>
      </div>
      
      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-lg">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1">
            <path d="M8 5v14l11-7L8 5z" fill="#374151" />
          </svg>
        </div>
      </div>
    </div>
  );
}