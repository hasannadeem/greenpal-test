import React from 'react';
import FeatureCard from './featureCard';

export default function FeaturesGrid({ 
  className = '',
  ...props 
}) {
  const features = [
    {
      icon: '🏡',
      title: 'Local Experts',
      description: 'Connect with lawn care professionals in your neighborhood who know your local climate and grass types.'
    },
    {
      icon: '💰',
      title: 'Competitive Pricing',
      description: 'Get multiple quotes and choose the best value for your lawn care needs and budget.'
    },
    {
      icon: '⏰',
      title: 'Quick Scheduling',
      description: 'Book services that fit your schedule with flexible timing and reliable professionals.'
    },
    {
      icon: '🌱',
      title: 'Quality Guaranteed',
      description: 'All professionals are vetted and insured, with satisfaction guaranteed on every job.'
    }
  ];

  return (
    <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 ${className}`} {...props}>
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </div>
  );
}