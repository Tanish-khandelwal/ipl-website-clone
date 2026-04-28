import React from 'react';
import { FaChevronLeft, FaChevronRight, FaShareAlt, FaRegEye } from 'react-icons/fa';

// --- 1. Reusable Video Row Component ---
// We define this first so we can use it multiple times below!
const VideoRow = ({ title, videos }) => {
  return (
    <div className="mb-12">
      
      {/* Row Header: Title and Controls */}
      <div className="flex justify-between items-center mb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-20">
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
      <div className="flex gap-5 overflow-x-auto pb-6 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth scrollbar-hide max-w-[100vw] mx-12">
        
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="flex flex-col flex-shrink-0 w-[280px] sm:w-[320px] bg-white rounded-2xl overflow-hidden snap-start cursor-pointer group shadow-lg"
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
                <h3 className="text-[#0b1426] font-bold text-[15px] leading-tight line-clamp-2">
                  {video.title}
                </h3>
                <button className="text-gray-400 hover:text-[#ef4123] transition-colors mt-0.5 flex-shrink-0">
                  <FaShareAlt className="text-lg" />
                </button>
              </div>

              {/* Meta Data (Date, Views, Duration) */}
              <div className="flex justify-between items-center text-gray-500 text-[11px] font-medium mt-auto">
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
const VideoGalleries = () => {
  
  // Dummy data based on your screenshots
  const magicMomentsData = [
    {
      id: 1,
      title: "Kru-cial cameo! Krunal Pandya's 23*(12) delivers the finish",
      date: "24 Apr, 2026",
      views: "7.2k",
      duration: "02:48 mins",
      image: "https://img.youtube.com/vi/SbGxEz97NME/maxresdefault.jpg"
    },
    {
      id: 2,
      title: "6,6,W: Holder ends Kohli's knock after back-to-back maximums",
      date: "24 Apr, 2026",
      views: "5.3k",
      duration: "01:49 mins",
      image: "https://img.youtube.com/vi/opOoaYh2Lag/maxresdefault.jpg"
    },
    {
      id: 3,
      title: "How did that go for a six? ft. Tim David",
      date: "24 Apr, 2026",
      views: "6.6k",
      duration: "00:41 mins",
      image: "https://img.youtube.com/vi/joZeWtci6sc/maxresdefault.jpg"
    },
    {
      id: 4,
      title: "A ROYAL stand! Kohli and Padikkal's 115(59) makes the difference",
      date: "24 Apr, 2026",
      views: "12.1k",
      duration: "01:31 mins",
      image: "https://img.youtube.com/vi/feuXb2GDIDI/maxresdefault.jpg"
    }
  ];

  const exclusiveData = [
    {
      id: 1,
      title: "Captain Rajat - Leading from the Front",
      date: "24 Apr, 2026",
      views: "74.1k",
      duration: "03:48 mins",
      image: "https://img.youtube.com/vi/If4Zdjf5Ff4/maxresdefault.jpg"
    },
    {
      id: 2,
      title: "Celebrating in Style, with Akeal Hosein and Noor Ahmad",
      date: "24 Apr, 2026",
      views: "45.1k",
      duration: "02:42 mins",
      image: "https://img.youtube.com/vi/ktIJEs5XItc/maxresdefault.jpg"
    },
    {
      id: 3,
      title: "I felt the intensity of MI-CSK rivalry: Sanju Samson",
      date: "24 Apr, 2026",
      views: "32.6k",
      duration: "01:47 mins",
      image: "https://img.youtube.com/vi/rX07-kkp0Fk/hqdefault.jpg"
    },
    {
      id: 4,
      title: "Being all-rounder, Being Ravindra Jadeja",
      date: "23 Apr, 2026",
      views: "54.4k",
      duration: "02:21 mins",
      image: "https://img.youtube.com/vi/890SSrXtwWM/maxresdefault.jpg"
    }
  ];

  return (
    // Outer container with the dark background
    <div className="bg-[#0b1426] w-full py-12 overflow-hidden">
      {/* We reuse the VideoRow component twice, passing different props! */}
      <VideoRow title="Magic Moments" videos={magicMomentsData} />
      <VideoRow title="IPL Exclusive" videos={exclusiveData} />
    </div>
  );
};

export default VideoGalleries;