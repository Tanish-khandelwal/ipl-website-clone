import React from 'react';
import { FaImage, FaClipboardList, FaPlayCircle } from 'react-icons/fa';

const TournamentStats = () => {
  return (
    <div className="bg-[#0b1426] w-full py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-8 tracking-wide">
          2026 In Numbers
        </h2>

        {/* The Bento Box Grid 
          Mobile: Single column (grid-cols-1)
          Desktop: 12-column grid for precise width control
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          
          {/* --- ROW 1 --- */}
          
          {/* 1. Sixes (Spans 3 cols on desktop) */}
          <div className="col-span-1 lg:col-span-3 bg-gradient-to-b from-[#1c75ff] to-[#0055ff] rounded-xl flex flex-col items-center justify-center py-10 shadow-lg relative overflow-hidden group cursor-pointer">
            <span className="text-white text-5xl md:text-6xl font-black mb-1 group-hover:scale-110 transition-transform duration-300">650</span>
            <span className="text-white/80 text-sm font-bold tracking-wider uppercase">Sixes</span>
            {/* Pagination Dots */}
            <div className="flex gap-1 mt-4">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            </div>
          </div>

          {/* 2. Winners Card (Spans 6 cols on desktop) */}
          <div className="col-span-1 lg:col-span-6 bg-gradient-to-r from-[#f0a8c4] to-[#d66a93] rounded-xl relative overflow-hidden flex items-center justify-between px-8 py-10 shadow-lg cursor-pointer">
            {/* Giant Background Watermark */}
            <span className="absolute -left-4 md:left-4 -top-8 text-[10rem] md:text-[12rem] font-black text-white/20 select-none pointer-events-none leading-none">
              2008
            </span>
            
            <div className="relative z-10 flex flex-col items-center w-full">
              <span className="text-white/90 text-sm md:text-base font-bold tracking-widest uppercase mb-1 drop-shadow-md">Winners</span>
              <span className="text-white text-2xl md:text-4xl font-black tracking-widest uppercase drop-shadow-md text-center">Rajasthan Royals</span>
            </div>
            
            <div className="relative z-10 w-20 h-20 md:w-28 md:h-28 flex-shrink-0 drop-shadow-2xl">
              {/* Replace with actual RR Logo */}
              <img src="https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Rajasthan_Royals_Logo.svg/1200px-Rajasthan_Royals_Logo.svg.png" alt="RR Logo" className="w-full h-full object-contain" />
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
               <div className="w-4 h-1.5 rounded-full bg-white"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            </div>
          </div>

          {/* 3. Fifties (Spans 3 cols on desktop) */}
          <div className="col-span-1 lg:col-span-3 bg-gradient-to-b from-[#1ebfff] to-[#0088ff] rounded-xl flex flex-col items-center justify-center py-10 shadow-lg relative overflow-hidden group cursor-pointer">
            <span className="text-white text-5xl md:text-6xl font-black mb-1 group-hover:scale-110 transition-transform duration-300">70</span>
            <span className="text-white/80 text-sm font-bold tracking-wider uppercase">Fifties</span>
            <div className="flex gap-1 mt-4">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            </div>
          </div>

          {/* --- ROW 2 --- */}

          {/* 4. Orange Cap (Spans 6 cols) */}
          <div className="col-span-1 lg:col-span-6 bg-gradient-to-r from-[#ff7a33] to-[#e65c00] rounded-xl relative overflow-hidden flex items-center justify-between p-6 shadow-lg h-[200px] cursor-pointer">
             {/* Background graphic */}
             <div className="absolute left-10 top-0 w-64 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent pointer-events-none"></div>
             
             {/* Player Image */}
             <div className="relative z-10 w-[140px] md:w-[180px] h-full flex items-end self-end -mb-6">
                <img src="https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/212.png" alt="Abhishek Sharma" className="w-full object-cover object-top h-[120%] drop-shadow-2xl" />
             </div>

             {/* Stats */}
             <div className="relative z-10 flex flex-col justify-center flex-grow pl-4 md:pl-8">
                <div className="bg-white text-[#e65c00] text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm inline-block w-max mb-2 flex items-center gap-1">
                  <span>🏏</span> Orange Cap
                </div>
                <h3 className="text-white text-xl md:text-2xl font-bold mb-4">Abhishek Sharma</h3>
                
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-white text-xs md:text-sm">
                  <span className="font-medium text-white/80">Total Runs</span>
                  <span className="font-bold">380</span>
                  <span className="font-medium text-white/80">Strike Rate</span>
                  <span className="font-bold">212.29</span>
                  <span className="font-medium text-white/80">Matches Played</span>
                  <span className="font-bold">8</span>
                </div>

                <div className="flex gap-1 mt-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
             </div>
          </div>

          {/* 5. MVP (Spans 6 cols) */}
          <div className="col-span-1 lg:col-span-6 bg-gradient-to-r from-[#114bbf] to-[#0a2e7a] rounded-xl relative overflow-hidden flex items-center justify-between p-6 shadow-lg h-[200px] cursor-pointer">
             <div className="absolute left-10 top-0 w-64 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none"></div>
             
             <div className="relative z-10 w-[140px] md:w-[180px] h-full flex items-end self-end -mb-6">
                <img src="https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/212.png" alt="Abhishek Sharma" className="w-full object-cover object-top h-[120%] drop-shadow-2xl" />
             </div>

             <div className="relative z-10 flex flex-col justify-center flex-grow pl-4 md:pl-8">
                <div className="bg-white text-[#114bbf] text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm inline-block w-max mb-2">
                  MVP
                </div>
                <h3 className="text-white text-xl md:text-2xl font-bold mb-4">Abhishek Sharma</h3>
                
                <div className="flex items-center gap-4 text-white">
                  <span className="font-medium text-white/80 text-sm">Points</span>
                  <span className="font-black text-3xl">213</span>
                </div>

                <div className="flex gap-1 mt-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
                </div>
             </div>
          </div>

          {/* --- ROW 3 --- */}

          {/* 6. Pics Icon (Spans 2 cols) */}
          <div className="col-span-1 lg:col-span-2 bg-[#0d285c] hover:bg-[#153a82] transition-colors rounded-xl flex flex-col items-center justify-center p-6 shadow-lg cursor-pointer group border border-white/5">
             <div className="bg-white rounded-lg p-3 mb-3 group-hover:scale-110 transition-transform">
               <FaImage className="text-[#0d285c] text-2xl" />
             </div>
             <span className="text-white text-xs font-medium tracking-wide">Pics</span>
          </div>

          {/* 7. Interesting Facts (Spans 6 cols) */}
          <div className="col-span-1 lg:col-span-6 bg-gradient-to-r from-[#442c52] to-[#7d3b23] rounded-xl flex flex-col items-center justify-center p-6 shadow-lg cursor-pointer border-t-2 border-orange-400">
             <h4 className="text-white text-xl font-bold mb-3 tracking-wide">Interesting Facts</h4>
             <p className="text-white/90 text-sm md:text-base text-center leading-relaxed px-4">
               <span className="font-serif text-2xl leading-none text-white/60 mr-1">"</span>
               PBKS successfully chased a target of 265 runs, the highest successful run chase in TATA IPL history.
               <span className="font-serif text-2xl leading-none text-white/60 ml-1">"</span>
             </p>
          </div>

          {/* 8. Match Reports (Spans 2 cols) */}
          <div className="col-span-1 lg:col-span-2 bg-gradient-to-br from-[#8a1c88] to-[#601269] hover:brightness-110 transition-all rounded-xl flex flex-col items-center justify-center p-6 shadow-lg cursor-pointer group">
             <div className="border-2 border-white rounded-lg p-2 mb-3 group-hover:scale-110 transition-transform">
               <FaClipboardList className="text-white text-2xl" />
             </div>
             <span className="text-white text-xs font-medium tracking-wide">Match Reports</span>
          </div>

          {/* 9. Highlights (Spans 2 cols) */}
          <div className="col-span-1 lg:col-span-2 bg-gradient-to-br from-[#a61376] to-[#750b55] hover:brightness-110 transition-all rounded-xl flex flex-col items-center justify-center p-6 shadow-lg cursor-pointer group">
             <div className="border-2 border-white rounded-xl p-2 mb-3 group-hover:scale-110 transition-transform flex items-center justify-center">
               <FaPlayCircle className="text-white text-2xl" />
             </div>
             <span className="text-white text-xs font-medium tracking-wide">Highlights</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TournamentStats;