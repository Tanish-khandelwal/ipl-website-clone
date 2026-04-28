import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlay } from 'react-icons/fa';
import { FaShareNodes, FaRegEye } from 'react-icons/fa6';

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Expanded to 3 slides with different video IDs and titles
  const slides = [
    {
      id: 1,
      tag: "Video",
      title: "Jofra Archer's thunderous 3/20 powers RR",
      date: "22 Apr, 2026",
      duration: "01:31 mins",
      views: "21.2k",
      videoId: "HNraOjKoLG8" 
    },
    {
      id: 2,
      tag: "Highlight",
      title: "Virat Kohli's spectacular century lights up Bengaluru",
      date: "21 Apr, 2026",
      duration: "02:45 mins",
      views: "105.4k",
      videoId: "9-KBjw_WWvU"
    },
    {
      id: 3,
      tag: "Magic Moment",
      title: "Bumrah's perfect yorker dismisses the captain",
      date: "20 Apr, 2026",
      duration: "00:58 mins",
      views: "45.8k",
      videoId: "gI5A2gy8izA" 
    }
  ];

  // Navigation Functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden group bg-[#0b1426]">
      
      {/* 1. The Iframe Video Background */}
      {/* We use a key based on the videoId so React forces the iframe to reload on slide change */}
      <div key={slide.videoId} className="absolute inset-0 w-full h-full">
        <iframe
          className="w-full h-full scale-[1.3] pointer-events-none" 
          src={`https://www.youtube.com/embed/${slide.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${slide.videoId}`}
          title="Video Background"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>

      {/* 2. Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1426] via-[#0b1426]/70 to-transparent"></div>

      {/* 3. Navigation Arrows with onClick events */}
      <button 
        onClick={prevSlide}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl md:text-4xl transition-colors z-10 cursor-pointer"
      >
        <FaChevronLeft className="font-light" />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl md:text-4xl transition-colors z-10 cursor-pointer"
      >
        <FaChevronRight className="font-light" />
      </button>

      {/* 4. Main Content Container */}
      <div className="absolute inset-0 flex flex-col justify-center w-full max-w-8xl mt-30 px-12 sm:px-16 lg:px-20 ">
        
        {/* Dynamic Progress Dashes */}
        <div className="flex mb-6">
          {slides.map((_, index) => (
            <div 
              key={index}
              className={`h-1 w-8 transition-colors duration-300 ${
                index === currentSlide ? "bg-[#ef4123]" : "bg-gray-500/50"
              }`}
            ></div>
          ))}
        </div>

        {/* Tag */}
        <div className="mb-4">
          <span className="bg-[#ef4123] text-white text-[11px] tracking-wider px-2 py-1.5 uppercase">
            {slide.tag}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-white text-2xl sm:text-4xl md:text-4xl font-bold leading-tight max-w-fit mb-4">
          {slide.title}
        </h1>

        {/* Meta Information */}
        <div className="flex items-center text-gray-300 text-sm font-normal gap-2 mb-8">
          <span>{slide.date}</span>
          <span className="text-gray-500">|</span>
          <span>{slide.duration}</span>
          <span className="text-gray-500">|</span>
          <span className="flex items-center gap-1.5">
            <FaRegEye className="text-lg" /> {slide.views}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button className="bg-[#ef4123] hover:bg-[#d0351c] transition-colors text-white px-5 py-2.5 flex items-center gap-2 font-bold text-sm tracking-wide shadow-lg italic">
            <FaPlay className="text-xs" /> Play
          </button>
          
          <button className="border border-white/40 hover:bg-white/10 transition-colors text-white p-2.5 flex items-center justify-center">
            <FaShareNodes className="text-lg" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Slider;