import React from 'react';
import Background from './background';
import Header from './header';
import HeroSection from './heroSection';
import TrustBadges from './trustBadges';
import HowItWorks from './howItWorks';
import MowingFrequency from './mowingFrequency';
import QuoteSection from './quoteSection';
import FindLawnSection from './findLawnSection';
import FeaturesSection from './featuresSection';
import TopProviders from './topProviders';
import FAQ from './faq';
import CTASection from './ctaSection';
import Footer from './footer';
import InstantQuote from './instantQuote';
import LocalServices from './localServices';
import Leaderboard from './leaderboard';
import TrustIndicators from './trustIndicators';
import SearchSection from './searchSection';
import RecentlyMowed from './recentlyMowed';
import HowWork from './howWork';
import Reviews from './reviews';
import HowRank from './howRank';
import AboutCity from './aboutCity';

export default function App() {
  const handleSeePrices = () => {
    //console.log('See Prices clicked!');
  };

  const handleSearch = (zipCode) => {
    //console.log('Search for lawn care in:', zipCode);
  };

  const handleGetStarted = () => {
    //console.log('Get Started clicked!');
  };

  return (
    <div className="min-h-screen">
      <Background>
        {/* Header */}
        <Header 
          onButtonClick={handleSeePrices}
          buttonText="See Prices"
        />
        
        {/* Hero Section */}
        <HeroSection onSearch={handleSearch} />

      </Background>
        
        <TrustIndicators />

        <SearchSection />
        
        {/* FAQ Section */}
        <FAQ />
  
        {/* Top Rated Providers with Reviews */}
        <TopProviders />

        {/* How It Works */}
        <HowItWorks />
        
        {/* Mowing Frequency Selection */}
        <MowingFrequency />
        
        {/* Instant Quote */}
        <InstantQuote />

        {/* Local Services */}
        <LocalServices city="Indianapolis" state="Indiana" />

        {/* Leaderboard */}
        <Leaderboard city="Indianapolis" />

        {/* Recently Mowed */}
        <RecentlyMowed city="Columbus" />

        {/* How Work */}
        <HowWork city="Columbus" />

        {/* About City */}
        <AboutCity city="Indianapolis" state="Indiana" />

        {/* Reviews */}
        <Reviews />

        {/* How Rank */}
        <HowRank />

        
        {/* Call to Action Section */}
        <CTASection />
        
        {/* Footer */}
        <Footer />
    </div>
  );
}