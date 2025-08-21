import React from 'react';
import Logo from './logo';
import Button from './button';

export default function Footer({
  className = '',
  ...props
}) {
  return (
    <footer className={`bg-[#093755] text-white py-12 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      <div className="max-w-7xl mx-auto mt-2">
        {/* Header Section */}
        <div className="text-center mb-8 px-4">
          <Logo className="mb-2 mx-auto" width={140} height="auto" />
          <p className="text-white/70 max-w-2xl mx-auto mb-4 text-sm">
            GreenPal is hands-down the easiest way to book a local lawn care company for yard maintenance 
            services at an affordable price. If you're looking for same day lawn mowing or next day lawn cutting 
            services you're at the right place.
          </p>
          <p className="text-white/70 max-w-2xl mx-auto text-sm">
            GreenPal is the easiest way to book a lawn mowing services near me at the touch of a button without 
            even having to make a phone call.
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className='grid grid-cols-2 gap-8'>
          {/* GreenPal Section */}
          <div>
            <h4 className="text-xl font-normal mb-4 text-white">GreenPal</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Lawn Care Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Snow Removal Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Affordable Lawn Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lawn Care Near Me</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lawn Mowing Tips</a></li>
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <ul className="space-y-2 text-sm text-white/70 mt-11">
              <li><a href="#" className="hover:text-white transition-colors">Landscaping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Yard Clean Up Tips</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Order Lawn Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GreenPal Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>
          </div>
          <div className='grid grid-cols-2 gap-8'>
            {/* Providers Section */}
            <div>
                <h4 className="text-xl font-normal mb-4 text-white">Providers</h4>
                <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Apply to be a GreenPal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Business Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vendor Free Lawn</a></li>
                </ul>
            </div>

            {/* Connect Section */}
            <div>
                <h4 className="text-xl font-normal mb-4 text-white">Connect with us</h4>
                <div className="flex gap-2 mb-6 justify-start overflow-hidden">
                <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                </a>
                <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                </a>
                <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                </a>
                <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                </a>
                </div>
            </div>
            </div>
            </div>

        {/* App Download Section */}
        <div className="text-center mb-4">
          <h3 className="text-base font-semibold mb-6 text-white">Get the remote control for your lawn</h3>
          <div className="flex flex-row gap-4 justify-center items-center">
            <a href="#" className="border border-gray-400 hover:border-gray-300 text-white px-6 py-3 rounded-full flex items-center space-x-3 transition-colors bg-transparent">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <span className="text-sm font-medium">Play Store</span>
            </a>
            <a href="#" className="border border-gray-400 hover:border-gray-300 text-white px-6 py-3 rounded-full flex items-center space-x-3 transition-colors bg-transparent">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.17 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
              </svg>
              <span className="text-sm font-medium">App Store</span>
            </a>
          </div>
        </div>

        {/* GreenPal Image */}
        <div className="text-center mb-10 px-4">
          <img 
            src="/grn.png" 
            alt="GreenPal" 
            className="mx-auto w-full max-w-xs sm:max-w-sm h-auto"
          />
        </div>

        {/* Cities Section */}
        <div className="mb-8">
          <p className="text-xs text-white/60 leading-relaxed">
            Tucson, AZ San Diego, CA Albuquerque, NM El Paso, TX Los Angeles, CA Bakersfield, CA Salt Lake City, UT Lake Tahoe, NV Denver, CO Lubbock, TX Midland, TX Amarillo, TX Reno, NV San Jose, CA Sacramento, CA Abilene, TX Boise, ID Spring, TX Yukon, OK Oklahoma City, OK Moore, OK Norman, OK Edmond, OK Alamo Heights, TX White Settlement, TX San Antonio, TX Midwest City, OK Benbrook, TX Saginaw, TX Laredo, TX Killeen, TX Fort Worth, TX Converse, TX Schertz, TX Haltom City, TX Cibolo, TX Roanoke, TX Keller, TX North Richland Hills, TX New Braunfels, TX Denton, TX Hurst, TX Bedford, TX Flower Mound, TX Waco, TX Mansfield, TX Grapevine, TX Arlington, TX Euless, TX Austin, TX Lewisville, TX Grand Prairie, TX Seguin, TX Windemere, TX Irving, TX The Colony, TX Frisco, TX De Soto, TX Richardson, TX Lancaster, TX Garland, TX Plano, TX Mc Kinney, TX Garland, TX Mesquite, TX Wylie, TX Burleson, TX Tulsa, OK Corpus Christi, TX Mc Allen, TX Katy, TX Cypress, TX Cinco Ranch, TX Tomball, TX Rosenberg, TX Conroe, TX The Woodlands, TX Mission Bend, TX Portland, OR Sugar Land, TX Stafford, TX Missouri City, TX Brownsville, TX Aldine, TX Bellaire, TX Houston, TX Porter, TX Humble, TX Belleville, MO Atascocita, TX Spokane, WA Pearland, TX Pasadena, TX Omaha, NE Friendswood, TX League City, TX Baytown, TX Kansas City, MO
          </p>
        </div>

        {/* Bottom Links and Copyright */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap gap-4 text-xs text-white/70">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            </div>
            <p className="text-xs text-white/70">
              Copyright © 2025 GreenPal Co. All rights reserved.
            </p>
          </div>
          
          {/* See Prices Button */}
          <div className="w-full mt-8">
          <Button
            size="large"
            className="w-full py-4 text-lg font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-full"
          >
            See Prices <span className='scale-y-75 inline-block'>&rang;</span>
          </Button>
        </div>
        </div>
      </div>
    </footer>
  );
}