import React, { useState } from 'react';
import { FaSearch, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
import { FaChartSimple, FaMedal } from 'react-icons/fa6';

const Navbar = () => {
  // State to handle the mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Array of our main navigation links for cleaner code
  const navLinks = [
    "TICKETS", "MATCHES", "POINTS TABLE", "VIDEOS", "NEWS", "TEAMS", "FANTASY"
  ];

  return (
    // The main wrapper with the exact IPL blue background
    <nav className="bg-[#172b5c] relative z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-3 md:py-1">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. Left Side: IPL Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            {/* Replace this src with the actual IPL logo image path */}
            <img 
              src="https://documents.iplt20.com//ipl/assets/images/ipl-logo-new-old.png" 
              alt="IPL Logo" 
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* 2. Middle: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link, index) => (
              <a 
                key={index} 
                href="#" 
                className="text-white font-bold text-[13px] tracking-wider hover:underline transition-colors"
              >
                {link}
              </a>
            ))}
            
            {/* "More" link with dropdown icon */}
            <div className="flex items-center gap-1 cursor-pointer text-white font-bold text-[13px] tracking-wider hover:underline transition-colors group">
              <span>MORE</span>
              <FaChevronDown className="text-[10px] group-hover:rotate-180 transition-transform duration-300" />
            </div>
          </div>

          {/* 3. Right Side: Widgets & Search */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Fan Poll */}
            <div className="flex items-center gap-2 cursor-pointer group">
              <FaChartSimple className="text-[#f47920] text-2xl group-hover:scale-110 transition-transform" />
              <div className="flex flex-col leading-tight">
                <span className="text-[#f47920] text-[10px] font-bold uppercase">Fan</span>
                <span className="text-[#f47920] text-[14px] font-extrabold uppercase">Poll</span>
              </div>
            </div>

            {/* Viewers Choice */}
            <div className="flex items-center gap-2 cursor-pointer group">
              <FaMedal className="text-[#f47920] text-3xl group-hover:scale-110 transition-transform" />
              <div className="flex flex-col leading-tight">
                <span className="text-[#f47920] text-[10px] font-bold uppercase">Viewers</span>
                <span className="text-[#f47920] text-[14px] font-extrabold uppercase">Choice</span>
              </div>
            </div>

            {/* Search Icon */}
            <div className="pl-4 border-l border-[#2a3c6b] cursor-pointer">
              <FaSearch className="text-white text-xl hover:text-gray-300 transition-colors" />
            </div>
          </div>

          {/* 4. Mobile Menu Button (Hamburger) */}
          <div className="flex lg:hidden items-center gap-4">
             {/* Search icon stays visible on mobile */}
            <FaSearch className="text-white text-xl cursor-pointer hover:text-gray-300" />
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white text-2xl focus:outline-none"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

        </div>
      </div>

      {/* 5. Mobile Navigation Dropdown */}
      {/* This section only renders when isMobileMenuOpen is true */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0f1d40] border-t border-[#2a3c6b]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            {navLinks.map((link, index) => (
              <a 
                key={index} 
                href="#" 
                className="text-white block px-3 py-2 rounded-md text-base font-bold tracking-wider hover:bg-[#172b5c]"
              >
                {link}
              </a>
            ))}
            <a href="#" className="text-white block px-3 py-2 rounded-md text-base font-bold tracking-wider hover:bg-[#172b5c] flex justify-between items-center">
              MORE
              <FaChevronDown className="text-sm" />
            </a>
            
            {/* Mobile Widgets */}
            <div className="flex items-center justify-around mt-4 pt-4 border-t border-[#2a3c6b]">
               <div className="flex items-center gap-2">
                  <FaChartSimple className="text-[#f47920] text-xl" />
                  <span className="text-[#f47920] font-bold uppercase text-sm">Fan Poll</span>
               </div>
               <div className="flex items-center gap-2">
                  <FaMedal className="text-[#f47920] text-xl" />
                  <span className="text-[#f47920] font-bold uppercase text-sm">Viewers Choice</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;