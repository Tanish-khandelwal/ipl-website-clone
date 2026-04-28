import React from 'react';
// import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Points_Table = () => {
  // Data array exactly matching your screenshot
  const tableData = [
    {
      rank: 1,
      team: "PUNJAB KINGS",
      logo: "https://scores.iplt20.com/ipl/teamlogos/PBKS.png",
      points: 11, played: 6, won: 5, nrr: "1.420",
      form: ['W', 'W', 'W', 'N', 'W']
    },
    {
      rank: 2,
      team: "ROYAL CHALLENGERS BENGALURU",
      logo: "https://feeds-100mb.s3-ap-southeast-1.amazonaws.com/teamLogos/NVAlbtIyB81740555172aFPMviEPyJ1710927747rcb.png",
      points: 10, played: 7, won: 5, nrr: "1.101",
      form: ['W', 'L', 'W', 'W', 'L']
    },
    {
      rank: 3,
      team: "RAJASTHAN ROYALS",
      logo: "https://feeds-100mb.s3-ap-southeast-1.amazonaws.com/teamLogos/sSNjJEkBAx1742900310RR---New-Logo.png",
      points: 10, played: 7, won: 5, nrr: "0.790",
      form: ['W', 'L', 'L', 'W', 'W']
    },
    {
      rank: 4,
      team: "SUNRISERS HYDERABAD",
      logo: "https://scores.iplt20.com/ipl/teamlogos/SRH.png",
      points: 8, played: 7, won: 4, nrr: "0.820",
      form: ['W', 'W', 'W', 'L', 'L']
    },
    {
      rank: 5,
      team: "CHENNAI SUPER KINGS",
      logo: "https://scores.iplt20.com/ipl/teamlogos/CSK.png",
      points: 6, played: 7, won: 3, nrr: "0.210", // Guessed values as they were cut off
      form: ['W', 'L', 'W', 'W', 'L']
    }
  ];

  // Helper function to color the recent form badges
  const getFormBadgeStyle = (result) => {
    switch (result) {
      case 'W': return "text-green-600 border-green-600";
      case 'L': return "text-red-500 border-red-500";
      case 'N': return "text-gray-500 border-gray-500";
      default: return "text-gray-500 border-gray-500";
    }
  };

  return (
    <div className="w-full bg-white py-12 relative overflow-hidden">
      
      {/* Decorative Background Elements (Approximating the graphic behind the table) */}
      <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-pink-100/40 via-green-100/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-yellow-100/40 via-blue-100/20 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 relative z-10">
        
        {/* Header section */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[#0b1426] text-2xl md:text-3xl font-bold">Points Table</h2>
          {/* <div className="flex items-center gap-3 text-gray-300"> */}
             {/* Arrows match the inactive state in the screenshot */}
            {/* <FaChevronLeft className="text-xl font-light cursor-not-allowed" />
            <FaChevronRight className="text-xl font-light cursor-not-allowed" />
          </div> */}
        </div>

        {/* Scrollable Container */}
        <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
          
          {tableData.map((team) => (
            <div 
              key={team.rank} 
              className="flex flex-col flex-shrink-0 w-[260px] bg-white border border-gray-200 rounded-xl p-5 snap-start shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]"
            >
              
              {/* Top Row: Rank & Name */}
              <div className="flex items-start gap-3 h-12 mb-2">
                <span className="text-[44px] font-black text-[#0b1426] leading-none tracking-tighter shadow-sm">
                  {team.rank}
                </span>
                <span className="text-[11px] font-extrabold text-[#0b1426] uppercase leading-tight tracking-wider mt-1">
                  {team.team}
                </span>
              </div>

              {/* Middle: Logo */}
              <div className="w-20 h-20 rounded-full border border-gray-100 shadow-md mx-auto my-3 flex items-center justify-center p-2 bg-white">
                <img src={team.logo} alt={team.team} className="w-full h-full object-contain" />
              </div>

              {/* Stats Grid */}
              <div className="flex justify-between text-center mt-4 px-2">
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-[#0b1426]">{team.points}</span>
                  <span className="text-[10px] text-gray-400 font-medium">Points</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-[#0b1426]">{team.played}</span>
                  <span className="text-[10px] text-gray-400 font-medium">Played</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-[#0b1426]">{team.won}</span>
                  <span className="text-[10px] text-gray-400 font-medium">Won</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-green-600">{team.nrr}</span>
                  <span className="text-[10px] text-gray-400 font-medium">NRR</span>
                </div>
              </div>

              {/* Bottom: Recent Form */}
              <div className="mt-6 border-t border-gray-100 pt-4">
                <span className="text-[12px] font-bold text-[#0b1426] block mb-3">Recent form</span>
                <div className="flex items-center gap-2">
                  {team.form.map((result, index) => (
                    <div 
                      key={index} 
                      className={`w-[22px] h-[22px] rounded-full border flex items-center justify-center text-[10px] font-bold bg-white ${getFormBadgeStyle(result)}`}
                    >
                      {result}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Bottom Button */}
        <div className="flex justify-center mt-4">
          {/* Button wrapper with outer border outline trick */}
          <div className="border border-[#19398a] p-[3px] transform -skew-x-12 inline-block shadow-md">
            <button className="bg-[#19398a] hover:bg-blue-800 transition-colors px-10 py-3 text-white text-sm font-bold italic tracking-wide">
               {/* Un-skew the text so it is readable! */}
               <div className="transform skew-x-12">
                 Full Points Table
               </div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Points_Table;