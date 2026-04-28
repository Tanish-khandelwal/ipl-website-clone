import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Top_Performers = () => {
  // Data extracted directly from your video!
  const performersData = [
    {
      id: 1,
      badge: "Most Valuable Player",
      firstName: "Anshul",
      lastName: "Kamboj",
      primaryStat: "186.0",
      statLabel: "MVP",
      image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/3106.png", // Replace with player cutout
    },
    {
      id: 2,
      badge: "Fairplay",
      firstName: "CSK",
      lastName: "", // Left blank as it's a team award in the video
      primaryStat: "70",
      statLabel: "PTS",
      image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/102.png", 
    },
    {
      id: 3,
      badge: "Highest Score",
      firstName: "Abhishek",
      lastName: "Sharma",
      primaryStat: "135",
      statLabel: "HS",
      stats: { matches: 7, hs: "135*", avg: "53.83", boundaries: "25/27", milestones: "2/1" },
      image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/212.png", 
    },
    {
      id: 4,
      badge: "Orange Cap",
      firstName: "Virat",
      lastName: "Kohli",
      primaryStat: "328",
      statLabel: "Runs",
      stats: { matches: 7, hs: "81", avg: "54.67", boundaries: "36/12", milestones: "3/0" },
      image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/2.png", 
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Carousel Navigation Logic
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % performersData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + performersData.length) % performersData.length);
  };

  // Calculate who is on the left and right
  const activePlayer = performersData[currentIndex];
  const prevPlayer = performersData[(currentIndex - 1 + performersData.length) % performersData.length];
  const nextPlayer = performersData[(currentIndex + 1) % performersData.length];

  return (
    <div className="bg-[#0b1426] w-full py-10 relative overflow-hidden min-h-[500px] md:min-h-[600px] flex flex-col">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center z-30 mb-10">
        <h2 className="text-white text-2xl md:text-3xl font-bold">Top Performers</h2>
        
        <div className="flex items-center gap-4">
          <button className="border border-white/30 text-white px-4 py-1.5 text-sm font-medium hover:bg-white/10 transition-colors hidden sm:block rounded-sm">
            See More
          </button>
          <div className="flex items-center gap-2">
            <button 
              onClick={prevSlide}
              className="text-white/50 hover:text-white text-xl p-2 transition-colors focus:outline-none"
            >
              <FaChevronLeft />
            </button>
            <button 
              onClick={nextSlide}
              className="text-white hover:text-white text-xl p-2 transition-colors focus:outline-none"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Main Carousel Area */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-7xl mx-auto">
        
        {/* Previous Player (Faded on Left) */}
        <div className="absolute left-0 bottom-0 md:-left-10 opacity-30 scale-75 transform -translate-x-1/4 z-10 hidden sm:block transition-all duration-500">
          <img src={prevPlayer.image} alt="Previous" className="h-[300px] md:h-[400px] object-contain drop-shadow-2xl" />
        </div>

        {/* Next Player (Faded on Right) */}
        <div className="absolute right-0 bottom-0 md:-right-10 opacity-30 scale-75 transform translate-x-1/4 z-10 hidden sm:block transition-all duration-500">
          <img src={nextPlayer.image} alt="Next" className="h-[300px] md:h-[400px] object-contain drop-shadow-2xl" />
        </div>

        {/* Active Player (Center) */}
        {/* We use key={activePlayer.id} to force React to re-render and trigger the fade animation! */}
        <div 
          key={activePlayer.id} 
          className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full animate-fadeIn ml-2"
        >
          
          {/* Left Side: Player Image & Graphic */}
          <div className="relative flex justify-center items-end h-[250px] md:h-[400px]">
            {/* Simulated Firework/Mandala Background Graphic */}
            <div className="absolute inset-0 m-auto w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-xl z-0"></div>
            
            <img 
              src={activePlayer.image} 
              alt={activePlayer.firstName} 
              className="relative z-10 h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]" 
            />
          </div>

          {/* Right Side: Player Stats */}
          <div className="flex flex-col items-center md:items-start text-white max-w-md text-center md:text-left">
            
            {/* Badge */}
            <div className="border border-white/40 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ef4123]"></span>
              {activePlayer.badge}
            </div>

            {/* Name & Rank */}
            <div className="flex items-center gap-4 mb-2">
              <span className="text-6xl md:text-8xl font-black text-white/90 leading-none">1</span>
              <div className="flex flex-col leading-none">
                <span className="text-2xl md:text-3xl font-normal">{activePlayer.firstName}</span>
                <span className="text-4xl md:text-5xl font-bold uppercase">{activePlayer.lastName}</span>
              </div>
            </div>

            {/* Primary Stat */}
            <div className="flex items-baseline gap-2 text-[#ef4123] mb-6">
              <span className="text-5xl md:text-6xl font-black tracking-tighter">{activePlayer.primaryStat}</span>
              <span className="text-lg md:text-xl font-bold uppercase">{activePlayer.statLabel}</span>
            </div>

            {/* Detailed Stats Grid (Conditionally Rendered) */}
            {activePlayer.stats && (
              <div className="grid grid-cols-5 gap-4 md:gap-6 w-full border-t border-b border-gray-600/50 py-3 mb-6">
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-gray-400 text-[10px] font-bold uppercase">M</span>
                  <span className="font-bold text-sm">{activePlayer.stats.matches}</span>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-gray-400 text-[10px] font-bold uppercase">HS</span>
                  <span className="font-bold text-sm">{activePlayer.stats.hs}</span>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-gray-400 text-[10px] font-bold uppercase">Avg</span>
                  <span className="font-bold text-sm">{activePlayer.stats.avg}</span>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-gray-400 text-[10px] font-bold uppercase">4/6's</span>
                  <span className="font-bold text-sm">{activePlayer.stats.boundaries}</span>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-gray-400 text-[10px] font-bold uppercase">50/100's</span>
                  <span className="font-bold text-sm">{activePlayer.stats.milestones}</span>
                </div>
              </div>
            )}

            {/* Full Leaderboard Button */}
            <div className="border border-[#ef4123] p-[2px] transform -skew-x-12 inline-block mt-2">
              <button className="bg-[#ef4123] hover:bg-red-700 transition-colors px-8 py-2 text-white text-xs font-bold italic tracking-wide">
                <div className="transform skew-x-12 uppercase">
                  Full Leaderboard
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Top_Performers;