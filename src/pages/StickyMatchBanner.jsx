import React from 'react';
import { FaChevronRight } from 'react-icons/fa';

const StickyMatchBanner = () => {
  return (
    // Outer Wrapper: Fixed to the bottom of the viewport
    <div className="fixed bottom-0 left-0 w-full h-14 md:h-16 bg-[#e5e7eb] z-[60] flex items-stretch shadow-[0_-4px_10px_rgba(0,0,0,0.15)] text-sm border-t border-gray-300 font-sans">
       
       {/* Inner Container: Allows horizontal scrolling on small screens */}
       <div className="flex w-full h-full overflow-x-auto scrollbar-hide items-stretch">

         {/* 1. Schedule Block (Dark Blue) */}
         <div className="relative flex items-center bg-[#19398a] px-6 md:px-8 text-white transform -skew-x-12 -ml-4 flex-shrink-0 z-50 border-r border-[#19398a]">
            {/* Un-skew the content */}
            <div className="transform skew-x-12 flex items-center gap-2 font-bold tracking-wide pl-2 cursor-pointer group">
               Schedule
               <div className="bg-white text-[#19398a] rounded-full w-4 h-4 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                 <FaChevronRight className="text-[8px]" />
               </div>
            </div>
         </div>

         {/* 2. LIVE Block (Red) */}
         {/* <div className="relative flex items-center bg-[#ef4123] px-5 text-white transform -skew-x-12 -ml-3 flex-shrink-0 z-40 shadow-sm">
            <div className="transform skew-x-12 flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider">
               <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
               LIVE
            </div>
         </div> */}

         {/* 3. Match Details Block (White) */}
         <div className="relative flex items-center bg-white px-8 transform -skew-x-12 -ml-3 flex-shrink-0 z-30 shadow-sm border-r border-gray-200 min-w-[350px] md:min-w-[400px]">
            <div className="transform skew-x-12 flex items-center justify-between w-full h-full gap-6">

               {/* Team 1 Score */}
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex-shrink-0">
                     <img src="https://scores.iplt20.com/ipl/teamlogos/b7GnGJW4bi1772703245LSG.png" alt="Team 1" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex flex-col justify-center">
                     <span className="font-black text-[#0b1426] text-lg leading-none">155/8</span>
                     <span className="text-[9px] font-bold text-gray-500 uppercase mt-0.5">20.0 Overs</span>
                  </div>
               </div>

               {/* Center V/S & Match No */}
               <div className="flex flex-col items-center justify-center -mt-1">
                  <span className="text-[8px] font-bold text-gray-400 mb-0.5 whitespace-nowrap">Match 38</span>
                  <span className="text-[10px] italic font-bold text-[#0b1426]">V/S</span>
               </div>

               {/* Team 2 Score */}
               <div className="flex items-center gap-3 text-right">
                  <div className="flex flex-col justify-center">
                     <span className="font-black text-[#0b1426] text-lg leading-none">155/7</span>
                     <span className="text-[9px] font-bold text-gray-500 uppercase mt-0.5">20.0 Overs</span>
                  </div>
                  <div className="w-8 h-8 flex-shrink-0">
                     <img src="https://scores.iplt20.com/ipl/teamlogos/KKR.png" alt="Team 2" className="w-full h-full object-contain" />
                  </div>
               </div>
               
               {/* Faint Venue Details inside the white block */}
               <div className="hidden md:flex flex-col justify-center pl-4 border-l border-gray-100 h-3/4">
                  <span className="text-[8px] text-gray-400 max-w-[120px] leading-tight truncate">
                    Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow
                  </span>
               </div>

            </div>
         </div>

         {/* 4. Super Over Block (Purple/Magenta) */}
         <div className="relative flex items-center bg-[#b01e7a] px-6 md:px-8 text-white transform -skew-x-12 -ml-3 flex-shrink-0 z-20 border-r border-gray-300 shadow-sm">
            
            {/* Top Attached Tab */}
            <div className="absolute top-0 left-6 bg-[#b01e7a] text-white text-[7px] font-bold px-2 py-0.5 rounded-b-sm transform skew-x-12 -translate-y-[1px]">
               SUPER OVER
            </div>
            
            <div className="transform skew-x-12 flex items-center gap-3 font-bold text-[10px] md:text-xs tracking-wide mt-2">
               <span>LSG 1/2 <span className="font-normal text-[9px] ml-0.5 text-white/80">0.3 Ov</span></span>
               <span className="text-white/50">-</span>
               <span>4/0 <span className="font-normal text-[9px] ml-0.5 text-white/80">0.1 Ov</span> KKR</span>
            </div>
         </div>

         {/* 5. Result Statement (White) */}
         {/* 'flex-grow' ensures this block takes up remaining space to push Match Centre to the right edge */}
         <div className="relative flex items-center bg-white px-8 text-[#0b1426] transform -skew-x-12 -ml-3 flex-shrink-0 flex-grow z-10 border-r border-gray-200">
            <div className="transform skew-x-12 font-bold text-xs md:text-[13px] truncate whitespace-nowrap">
               Kolkata Knight Riders Won by Super Over
            </div>
         </div>

         {/* 6. Match Centre (Black) */}
         <div className="relative flex items-center bg-[#0b1426] hover:bg-black transition-colors px-6 md:px-10 text-white transform -skew-x-12 -mr-4 flex-shrink-0 z-20 cursor-pointer">
            <div className="transform skew-x-12 flex items-center gap-2 font-bold text-xs md:text-sm tracking-wide pr-2">
               Match Centre <FaChevronRight className="text-[10px]" />
            </div>
         </div>

       </div>
    </div>
  );
};

export default StickyMatchBanner;