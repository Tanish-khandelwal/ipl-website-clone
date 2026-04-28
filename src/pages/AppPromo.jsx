import React from 'react';

const AppPromo = () => {
  return (
    // Main container with the official IPL deep blue background
    <div className="bg-[#19398a] w-full py-16 lg:py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 text-white z-10">
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-wide">
            Experience IPL like never before
          </h2>
          
          {/* Paragraphs with customized spacing and line-height */}
          <div className="space-y-6 text-base md:text-lg text-white/90 leading-relaxed max-w-xl">
            <p>
              Stay ahead of the game with live scores, breaking stories, 
              match highlights, press conferences, and everything in 
              between — all in one place.
            </p>
            <p>
              The official IPL app brings you closer to the action, 
              wherever you are.
            </p>
            <p className="font-bold text-white tracking-wide">
              Now on Android and iOS — download for free.
            </p>
          </div>
          
          {/* App Store Download Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            {/* Google Play Button */}
            <a href="#" className="hover:scale-105 transition-transform duration-300 drop-shadow-md">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Get it on Google Play" 
                className="h-10 md:h-12 w-auto" 
              />
            </a>
            
            {/* Apple App Store Button */}
            <a href="#" className="hover:scale-105 transition-transform duration-300 drop-shadow-md">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="Download on the App Store" 
                className="h-10 md:h-12 w-auto" 
              />
            </a>
          </div>

        </div>

        {/* Right Side: Image / Graphic */}
        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end items-center mt-8 lg:mt-0 z-10">
          
          {/* Note: This is where the colorful radial graphic and the hand holding the phone goes. 
            On the actual site, this is usually exported as one single transparent .png image.
          */}
          <div className="relative w-full max-w-md lg:max-w-lg aspect-square flex items-center justify-center">
            <img 
              src="https://documents.iplt20.com//ipl/assets/images/new-hand-mobile.png" 
              alt="IPL Mobile App" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>

        </div>
        
      </div>
    </div>
  );
};

export default AppPromo;