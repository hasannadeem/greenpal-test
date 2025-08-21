import React, { useState } from 'react';

export default function FAQItem({ 
  question,
  answer,
  className = '',
  ...props 
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`bg-white/10 backdrop-blur-sm rounded-lg ${className}`} {...props}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/20 transition-colors rounded-lg"
      >
        <span className="font-semibold text-white">{question}</span>
        <span className="text-white text-xl ml-4">{isOpen ? '−' : '+'}</span>
      </button>
      
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-white/90 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
