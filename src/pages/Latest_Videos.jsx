import React from 'react';
import { FaChevronLeft, FaChevronRight, FaShareAlt, FaRegEye } from 'react-icons/fa';

// --- 1. Reusable Video Row Component ---
// We define this first so we can use it multiple times below!
const VideoRow = ({ title, videos }) => {
  return (
    <div className="mb-12">
      
      {/* Row Header: Title and Controls */}
      <div className="flex justify-between items-center mb-6 px-4 sm:px-6 lg:px-5 max-w-7xl mx-20">
        <h2 className="text-white text-2xl md:text-3xl font-bold">{title}</h2>
        
        <div className="flex items-center gap-4">
          <button className="border border-white/30 text-white px-4 py-1.5 text-sm font-medium hover:bg-white/10 transition-colors hidden sm:block">
            See More
          </button>
          <div className="flex items-center gap-2 text-white/50">
            <FaChevronLeft className="text-xl cursor-pointer hover:text-white transition-colors" />
            <FaChevronRight className="text-xl cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </div>

      {/* Scrollable Video Cards Container */}
      <div className="flex gap-5 overflow-x-auto pb-6 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth scrollbar-hide max-w-[100vw] mx-15">
        
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="flex flex-col flex-shrink-0 w-[280px] sm:w-[320px] bg-[#19398a] rounded-2xl overflow-hidden snap-start cursor-pointer group shadow-lg"
          >
            {/* Thumbnail */}
            <div className="w-full h-[160px] sm:h-[180px] relative overflow-hidden bg-gray-200">
              <img 
                src={video.image} 
                alt={video.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Card Content */}
            <div className="p-4 flex flex-col justify-between flex-grow">
              
              {/* Title and Share Icon */}
              <div className="flex justify-between items-start gap-3 mb-4">
                {/* line-clamp-2 cuts off the text after 2 lines */}
                <h3 className="text-white font-bold text-[15px] leading-tight line-clamp-2">
                  {video.title}
                </h3>
                <button className="text-gray-400 hover:text-[#ef4123] transition-colors mt-0.5 flex-shrink-0">
                  <FaShareAlt className="text-lg" />
                </button>
              </div>

              {/* Meta Data (Date, Views, Duration) */}
              <div className="flex justify-between items-center text-gray-400 text-[11px] font-medium mt-auto">
                <div className="flex items-center gap-2">
                  <span>{video.date}</span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <FaRegEye className="text-[13px]" /> {video.views}
                  </span>
                </div>
                <span>{video.duration}</span>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- 2. Main Container Component ---
// This is what we actually export and use in App.jsx
const Latest_Videos = () => {
  
  // Dummy data based on your screenshots
  const magicMomentsData = [
    {
      id: 1,
      title: "Kru-cial cameo! Krunal Pandya's 23*(12) delivers the finish",
      date: "24 Apr, 2026",
      views: "7.2k",
      duration: "02:48 mins",
      image: "https://www.iplt20.com/news/4317/match-38-lsg-vs-kkr-code-of-conduct"
    },
    {
      id: 2,
      title: "6,6,W: Holder ends Kohli's knock after back-to-back maximums",
      date: "24 Apr, 2026",
      views: "5.3k",
      duration: "01:49 mins",
      image: "https://www.iplt20.com/assets/images/placeholder-bg.jpg"
    },
    {
      id: 3,
      title: "How did that go for a six? ft. Tim David",
      date: "24 Apr, 2026",
      views: "6.6k",
      duration: "00:41 mins",
      image: "https://www.iplt20.com/assets/images/placeholder-bg.jpg"
    },
    {
      id: 4,
      title: "A ROYAL stand! Kohli and Padikkal's 115(59) makes the difference",
      date: "24 Apr, 2026",
      views: "12.1k",
      duration: "01:31 mins",
      image: "https://www.iplt20.com/assets/images/placeholder-bg.jpg"
    }
  ];

  return (
    // Outer container with the dark background
    <div className="bg-[#0b1426] w-full py-12 overflow-hidden">
      {/* We reuse the VideoRow component twice, passing different props! */}
      <VideoRow title="Latest Videos" videos={magicMomentsData} />
    </div>
  );
};

export default Latest_Videos;
