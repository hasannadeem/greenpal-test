import React, { useState } from 'react';
import Button from './button';

export default function FAQ({ 
  className = '',
  ...props 
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "When is the best time of year to get landscaping projects done?",
      answer: "It's generally recommended to maintain a grass height of about 2.5 to 3 inches (6-8 cm). Different grass types may have specific height recommendations."
    },
    {
      question: "When is the best time of year to get landscaping projects done?",
      answer: "Spring and fall are typically the best times for most landscaping projects. Spring is ideal for planting and establishing new lawns, while fall is perfect for major renovations and tree planting."
    },
    {
      question: "What is the average cost for landscaping on the front of the house?",
      answer: "Front yard landscaping costs vary widely based on size and scope, typically ranging from $3,000 to $15,000 for a complete makeover, with basic improvements starting around $1,500."
    },
    {
      question: "What are some essential lawn mower maintenance tips?",
      answer: "Keep blades sharp, change oil regularly, clean the deck after use, replace air filters annually, and store properly during off-season with fuel stabilizer."
    },
    {
      question: "Are there any safety precautions to follow while mowing?",
      answer: "Always wear protective gear, inspect the area for debris, never mow wet grass, keep children and pets away, and never bypass safety features on your mower."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`pt-12 pb-4 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 ${className}`} {...props}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-0 px-6">
          <h2 className="text-4xl sm:text-4xl font-bold text-gray-700 mb-4 tracking-wide">
            How does GreenPal Work?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Common questions about how GreenPal can help you{' '}
            <span className="text-green-400 font-semibold">hire the best</span>{' '}
            lawn care service in Indianapolis
          </p>
        </div>
        
        {/* FAQ Items with Blur Overlay */}
        <div className="relative">
          <div className="mb-8">
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-lg font-medium text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 flex-shrink-0 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openIndex === index && (
                  <div className="pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
                
                {/* Light grey separator - except for last item */}
                {index < faqs.length - 1 && (
                  <div className="border-b border-gray-200"></div>
                )}
              </div>
            ))}
          </div>

          {/* Seamless fade overlay with button positioned lower */}
          <div className="absolute -bottom-4 left-0 right-0 h-32">
            {/* Multiple gradient layers for seamless effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/60 via-gray-50/30 via-gray-50/10 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50/80 to-transparent"></div>
            
            <div className="relative z-10 flex justify-center items-end h-full pb-2">
              <button className="w-full max-w-md py-4 border-2 bg-white/95 backdrop-blur-sm border-orange-400 text-orange-500 text-xl rounded-full font-semibold hover:bg-orange-50 transition-all duration-200 shadow-sm">
                See all FAQs <span className='scale-y-75 inline-block'>&rang;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}