import React from 'react';
import { FaXTwitter, FaInstagram, FaFacebookF } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="bg-[#061e59] w-full py-2 px-4 sm:px-6 lg:px-8 border-b border-[#1e2a4a]">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        
        {/* Left Side: Logos */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* BCCI Link */}
          <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            {/* Replace src with your actual BCCI logo path like: src="/src/assets/bcci-logo.png" */}
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center overflow-hidden">
                <img 
                  src="https://documents.iplt20.com//ipl/assets/images/BCCI_logo.png" 
                  alt="BCCI" 
                  className="w-full h-full object-cover"
                />
            </div>
            <span className="text-[#f8f9fa] font-medium tracking-wide">BCCI.TV</span>
          </a>

          {/* Vertical Separator */}
          <span className="text-[#3c4a6e] font-light">|</span>

          {/* WPL Link */}
          <a href="#" className="flex items-center hover:opacity-80 transition-opacity">
             {/* Replace src with your actual WPL logo path */}
            <img 
                src="https://documents.iplt20.com//ipl/assets/images/womens-premier-league-logonew.webp" 
                alt="WPL" 
                className="h-7 brightness-0 invert" 
            />
          </a>
        </div>

        {/* Right Side: Social Media */}
        <div className="flex items-center gap-3">
          <span className="text-[#aeb7c9] font-medium hidden sm:block">Follow Us</span>
          
          <div className="flex items-center gap-2">
            {/* X (Twitter) Icon */}
            <a href="https://x.com/IPL" className="w-7 h-7 rounded-full bg-[#2f406c] flex items-center justify-center hover:bg-[#3b4870] transition-colors group">
              <FaXTwitter className="text-[#112349] group-hover:text-white transition-colors text-[14px]" />
            </a>

            {/* Instagram Icon */}
            <a href="https://www.instagram.com/iplt20/" className="w-7 h-7 rounded-full bg-[#2f406c] flex items-center justify-center hover:bg-[#3b4870] transition-colors group">
              <FaInstagram className="text-[#112349] group-hover:text-white transition-colors text-[16px]" />
            </a>

            {/* Facebook Icon */}
            <a href="https://www.facebook.com/IPL/" className="w-7 h-7 rounded-full bg-[#2f406c] flex items-center justify-center hover:bg-[#3b4870] transition-colors group">
              <FaFacebookF className="text-[#112349] group-hover:text-white transition-colors text-[14px]" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Header;