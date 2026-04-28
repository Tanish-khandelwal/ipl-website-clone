import React from 'react';

const Results = () => {
  const resultsData = [
    {
      id: 1,
      matchNo: "Match 35",
      team1: { name: "KKR", logo: "https://scores.iplt20.com/ipl/teamlogos/DC.png", score: "264/2", overs: "20.0 Overs" },
      team2: { name: "PBKS", logo: "https://scores.iplt20.com/ipl/teamlogos/PBKS.png", score: "265/4", overs: "18.5 Overs" },
      resultText: "PUNJAB KINGS WON BY 6 WICKETS",
      stadium: "Arun Jaitley Stadium, Delhi",
      date: "25 APR 2026, 3:30 PM IST",
      potm: { name: "K L Rahul", stats: "Runs: 152(67)", image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/19.png" }
    },
    {
      id: 2,
      matchNo: "Match 34",
      team1: { name: "RCB", logo: "https://scores.iplt20.com/ipl/teamlogos/NVAlbtIyB81740555172aFPMviEPyJ1710927747rcb.png", score: "206/5", overs: "18.5 Overs" },
      team2: { name: "GT", logo: "https://scores.iplt20.com/ipl/teamlogos/Rwz7jmxIFN1774445093GT.png", score: "205/3", overs: "20.0 Overs" },
      resultText: "ROYAL CHALLENGERS BENGALURU WON BY 5 WICKETS",
      stadium: "M Chinnaswamy Stadium, Bengaluru",
      date: "24 APR 2026, 7:30 PM IST",
      potm: { name: "Virat Kohli", stats: "Runs: 81(44)", image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/2.png" }
    },
    {
      id: 3,
      matchNo: "Match 33",
      team1: { name: "CSK", logo: "https://scores.iplt20.com/ipl/teamlogos/MI.png", score: "104", overs: "19.0 Overs" },
      team2: { name: "LSG", logo: "https://scores.iplt20.com/ipl/teamlogos/CSK.png", score: "207/6", overs: "20.0 Overs" },
      resultText: "CHENNAI SUPER KINGS WON BY 103 RUNS",
      stadium: "Wankhede Stadium, Mumbai",
      date: "23 APR 2026, 7:30 PM IST",
      potm: { name: "Sanju Samson", stats: "Runs: 101(54)", image: "https://ipl-stats-sports-mechanic.s3.ap-south-1.amazonaws.com/ipl/playerimages/190.png" }
    }
  ];

  return (
    <div className="bg-[#1b2133] w-full py-16 relative overflow-hidden">
      
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <span className="text-[20rem] font-black text-white leading-none text-center">TATA<br/>IPL</span>
      </div>

      <div className="relative z-10 w-full max-w-[100vw]">
        
        {/* Header 'RESULTS' Box */}
        <div className="flex justify-center mb-12">
          <div className="border border-white/80 px-8 py-2 bg-white/5 backdrop-blur-sm">
            <h2 className="text-white text-3xl font-black tracking-widest uppercase">RESULTS</h2>
          </div>
        </div>

        {/* Carousel Container */}
        {/* Added extra top padding (pt-4) and bottom padding (pb-12) to handle absolute elements */}
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide px-4 md:px-[calc(50vw-225px)] pb-12 pt-4">
          
          {resultsData.map((match) => (
            <div 
              key={match.id} 
              /* pb-24 (96px) ensures a massive white gap exists between the POTM and the bottom of the card */
              className="flex flex-col flex-shrink-0 w-[340px] md:w-[450px] bg-white rounded-xl snap-center relative shadow-2xl pt-10 pb-24 px-6 md:px-8 mt-2"
            >
              
              {/* Match Number Pill (Corrected to Dark Background) */}
              <div className="absolute top-0 left-0 bg-[#31394d] text-white text-[11px] font-bold px-4 py-1.5 rounded-br-xl rounded-tl-xl tracking-wide shadow-sm">
                {match.matchNo}
              </div>

              {/* Scores Header Row */}
              <div className="flex justify-between items-center mb-8">
                
                {/* Team 1 */}
                <div className="flex items-center gap-3 w-[40%]">
                  <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                    <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-black text-[#0b1426] leading-none">{match.team1.score}</span>
                    <span className="text-[10px] md:text-xs font-semibold text-gray-500 mt-1">{match.team1.overs}</span>
                  </div>
                </div>

                {/* V/S Badge */}
                <div className="relative flex items-center justify-center w-[20%]">
                  <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center bg-white z-10">
                    <span className="text-[10px] font-bold text-gray-400 italic">V/S</span>
                  </div>
                  <div className="absolute w-12 h-[1px] bg-gray-300 transform -rotate-45 z-0"></div>
                </div>

                {/* Team 2 */}
                <div className="flex items-center justify-end gap-3 w-[40%] text-right">
                  <div className="flex flex-col items-end">
                    <span className="text-2xl md:text-3xl font-black text-[#0b1426] leading-none">{match.team2.score}</span>
                    <span className="text-[10px] md:text-xs font-semibold text-gray-500 mt-1">{match.team2.overs}</span>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                    <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                  </div>
                </div>
              </div>

              {/* Result Statement */}
              <h3 className="text-[#19398a] text-[15px] md:text-[17px] font-black text-center mb-4 leading-snug uppercase tracking-wide px-2">
                {match.resultText}
              </h3>

              {/* Location & Date */}
              <div className="text-center mb-6">
                <p className="text-[#0b1426] text-xs md:text-sm font-bold">{match.stadium}</p>
                <p className="text-gray-500 text-[10px] md:text-xs font-semibold mt-1 uppercase tracking-wider">{match.date}</p>
              </div>

              {/* Divider */}
              <hr className="border-gray-200 mb-6 w-[85%] mx-auto" />

              {/* Player of the Match */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                  <img src={match.potm.image} alt={match.potm.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] md:text-[15px] font-black text-[#0b1426]">{match.potm.name}</span>
                  <span className="text-[11px] font-medium text-gray-500">{match.potm.stats}</span>
                  <span className="text-[11px] font-bold text-[#ef4123] italic mt-0.5">Player of the Match</span>
                </div>
              </div>

              {/* Overlapping Slanted Button */}
              {/* This is positioned exactly on the bottom edge. Because of the pb-24 above, it will not overlap the text! */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[240px] z-20">
                <button className="w-full bg-[#ef4123] hover:bg-red-600 transition-colors text-white py-3 transform -skew-x-12 shadow-lg">
                  <span className="block transform skew-x-12 font-bold text-sm md:text-base italic tracking-wide">
                    View Match Centre
                  </span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
          <div className="w-2 h-2 rounded-full bg-white/30"></div>
        </div>

      </div>
    </div>
  );
};

export default Results;