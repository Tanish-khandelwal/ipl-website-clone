import React, { useEffect, useState } from 'react';

const Gallery = () => {
  // Fun extra: Let's make the greeting dynamic based on the user's time!
  const [greeting, setGreeting] = useState("Good Morning!");

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 12 && currentHour < 17) {
      setGreeting("Good Afternoon!");
    } else if (currentHour >= 17) {
      setGreeting("Good Evening!");
    } else {
      setGreeting("Good Morning!");
    }
  }, []);

  // Data for the shorts cards
  const shortsData = [
    { id: 1, match: "MIvCSK", image: "https://documents.iplt20.com/bcci/story/1776951402_200x200_56947_1776951402.jpg" },
    { id: 2, match: "LSGvRR", image: "https://documents.iplt20.com/bcci/story/1776865710_200x200_15363_1776865710.jpg" },
    { id: 3, match: "SRHvDC", image: "https://documents.iplt20.com/bcci/story/1776779001_200x200_54140_1776779000.jpg" },
    { id: 4, match: "GTvMI", image: "https://documents.iplt20.com/bcci/story/1776692558_200x200_50335_1776692557.JPG" },
    { id: 5, match: "PBKSvLSG", image: "https://documents.iplt20.com/bcci/story/1776688384_200x200_74948_1776688384.jpg" },
    { id: 6, match: "KKRvRR", image: "https://documents.iplt20.com/bcci/story/1776593878_200x200_46149_1776593878.jpg" },
    { id: 7, match: "SRHvCSK", image: "https://documents.iplt20.com/bcci/story/1776522358_200x200_7368_1776522358.jpg" },
    { id: 8, match: "RCBvDC", image: "https://documents.iplt20.com/bcci/story/1776505304_200x200_14164_1776505304.jpg" },
  ];

  return (
    // Main container with IPL dark blue background
    <div className="bg-[#0b1426] w-full py-8 relative overflow-hidden">
      
      {/* Decorative Left Side Graphic (Simulation of the streaks in the screenshot) */}
      <div className="absolute top-0 left-0 w-32 h-full opacity-30 pointer-events-none flex flex-col justify-center gap-4 -translate-x-10">
         <div className="h-6 w-full bg-yellow-500 rounded-full rotate-[-20deg]"></div>
         <div className="h-6 w-full bg-green-500 rounded-full rotate-[-20deg] translate-x-4"></div>
         <div className="h-6 w-full bg-pink-500 rounded-full rotate-[-20deg] translate-x-8"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="mb-6 ml-2 md:ml-8">
          <h2 className="text-white text-2xl font-bold tracking-wide">
            {greeting}
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Curated shorts for you
          </p>
        </div>

        {/* Horizontal Scrollable Gallery Container */}
        {/* 'overflow-x-auto' enables scrolling. 'scrollbar-hide' (custom CSS you can add later) makes it look clean */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory pr-4 scroll-smooth" 
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          
          {shortsData.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-3 flex-shrink-0 snap-start">
              
              {/* Card Image Container */}
              <div className="w-[100px] md:w-[130px] aspect-[3/4] rounded-xl overflow-hidden border border-white hover:border-white/60 transition-colors cursor-pointer group">
                <img 
                  src={item.image} 
                  alt={item.match} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Match Label */}
              <span className="text-white text-xs md:text-sm font-medium tracking-wide">
                {item.match}
              </span>
              
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Gallery;