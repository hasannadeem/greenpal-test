import React from 'react';
import logoSvg from '../../assets/images/logo.svg';

export default function Logo({ 
  alt = 'Logo', 
  width = 'auto', 
  height = 'auto',
  className = '',
  ...props 
}) {
  return (
    <img 
      src={logoSvg}
      alt={alt}
      width={width}
      height={height}
      className={`logo ${className}`}
      {...props}
    />
  );
}