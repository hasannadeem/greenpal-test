import React from 'react';

export default function TrustBadges({ 
  className = '',
  ...props 
}) {
  const badges = [
    { name: 'Forbes', logo: '📰' },
    { name: 'Time Inc', logo: '⏰' },
    { name: 'TechCrunch', logo: '💻' },
    { name: 'Business Insider', logo: '📊' },
    { name: 'Wall Street Journal', logo: '📈' }
  ];

  return (
    <section className={`py-8 sm:py-12 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-white/70 text-sm sm:text-base mb-6 font-medium">
          As seen in
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-12">
          {badges.map((badge, index) => (
            <div 
              key={index}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
            >
              <span className="text-lg sm:text-xl">{badge.logo}</span>
              <span className="text-sm sm:text-base font-medium">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
