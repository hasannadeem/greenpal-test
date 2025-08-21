import React from 'react';

export default function TrustIndicators({ 
  className = '',
  ...props 
}) {
  const logos = [
    {
      src: "https://greenpal-production.s3.amazonaws.com/images/local/landscaping-services-near-me.svg",
      alt: "Cheap grass cutting services near me",
      title: "Cheap lawn care services",
      height: "32px",
      width: "98px"
    },
    {
      src: "https://greenpal-production.s3.amazonaws.com/images/local/affordable-landscape-companies.svg",
      alt: "Affordable lawnmowing business",
      title: "Cheap lawn care services",
      height: "38px",
      width: "98px"
    },
    {
      src: "https://greenpal-production.s3.amazonaws.com/images/local/lawn-care-services-near-me-1.svg",
      alt: "Affordable landscape companies",
      title: "Grass cutting services nearby",
      height: "24px",
      width: "98px"
    },
    {
      src: "https://greenpal-production.s3.amazonaws.com/images/local/harverd-business-review.webp",
      alt: "Lawnmowing companies near me",
      title: "Yard maintenance businesses",
      height: "50px",
      width: "98px"
    },
    {
      src: "https://greenpal-production.s3.amazonaws.com/images/local/affordable-landscape-maintenance-services-1.svg",
      alt: "Affordable landscape maintenance services",
      title: "Craigslist lawn mowing services",
      height: "38px",
      width: "98px"
    }
  ];

  return (
    <section className={`py-6 bg-gradient-to-r from-[rgb(82,179,105)] to-[rgb(67,149,95)] ${className}`} {...props}>
      <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-white/90">As seen in...</h2>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logos Carousel */}
          <div className="flex-1">
            <div className="overflow-hidden">
              <div className="flex gap-8 items-center animate-marquee hover:animate-none">
                {/* Duplicate logos for continuous scroll */}
                {[...logos, ...logos].map((logo, index) => (
                  <div key={index} className="flex-shrink-0">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      title={logo.title}
                      style={{ height: logo.height, width: logo.width }}
                      className="opacity-80 hover:opacity-100 transition-opacity duration-200"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-white/30"></div>
          
          {/* Reviews Section */}
          <div className="flex-shrink-0 text-center lg:text-right">
            <div className="flex items-center gap-2 text-white">
              <h3 className="text-3xl font-bold text-white whitespace-nowrap">4.8/5</h3>
              
              <p className="text-white/90 whitespace-nowrap">
                6,510/n reviews
              </p>
              <div>
                <img
                  src="https://greenpal-production.s3.amazonaws.com/images/rating-stars.png"
                  alt="Rating stars"
                  className="h-6 cursor-pointer hover:opacity-80 transition-opacity"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}