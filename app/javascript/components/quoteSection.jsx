import React, { useState } from 'react';
import Button from './button';
import ReviewCard from './reviewCard';

export default function QuoteSection({ 
  className = '',
  ...props 
}) {
  const [currentReview, setCurrentReview] = useState(0);
  
  const reviews = [
    {
      name: "Sarah Johnson",
      location: "Austin, TX",
      rating: 5,
      review: "Found an amazing lawn care service through this platform. My yard has never looked better!",
      service: "Weekly Lawn Care"
    },
    {
      name: "Mike Chen",
      location: "Denver, CO", 
      rating: 5,
      review: "Quick, professional, and affordable. Exactly what I was looking for in lawn maintenance.",
      service: "Landscaping"
    },
    {
      name: "Jennifer Davis",
      location: "Miami, FL",
      rating: 4,
      review: "Great experience! The pro was punctual and did excellent work on my garden.",
      service: "Garden Maintenance"
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Quote Form */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Get a Free Quote
            </h2>
            <p className="text-lg text-white/90 mb-8 drop-shadow-md">
              Tell us about your lawn care needs and get matched with top-rated professionals in your area.
            </p>
            
            <form className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/50"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/50"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/50"
              />
              <textarea
                placeholder="Describe your lawn care needs..."
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/50 resize-none"
              />
              <Button size="large" className="w-full">
                Get Free Quote
              </Button>
            </form>
          </div>

          {/* Reviews Carousel */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              What Our Customers Say
            </h3>
            
            <div className="relative">
              <ReviewCard {...reviews[currentReview]} />
              
              {/* Carousel Controls */}
              <div className="flex justify-center items-center mt-6 space-x-4">
                <button
                  onClick={prevReview}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  ←
                </button>
                
                <div className="flex space-x-2">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentReview(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentReview ? 'bg-white' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextReview}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
