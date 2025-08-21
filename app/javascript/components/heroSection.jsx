import React from 'react';
import HeroTitle from './heroTitle';
import SearchForm from './searchForm';
import QuoteCard from './quoteCard';

export default function HeroSection({ 
  onSearch,
  className = '',
  ...props 
}) {
  return (
    <div> 
    <section className={`py-0 sm:py-0 lg:py-0 px-4 sm:px-6 lg:px-8 mt-0 ${className}`} {...props}>
    <div className="max-w-7xl mx-auto">
        <HeroTitle />
        <SearchForm onSubmit={onSearch} />
    </div>
    </section>
    <div className={`py-0 sm:py-0 lg:py-0 px-0 sm:px-0 lg:px-8 mt-0 ${className}`} {...props}>
    <div className="max-w-7xl mx-auto">
    <QuoteCard />
    </div>
    </div>
    </div>
  );
}