import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';

const EngagementZone = () => {
  // Data for the 3 engagement cards
  // Note: On the actual site, these are complex graphic images. 
  // You will want to replace these placeholder URLs with the actual images!
  const engagementData = [
    {
      id: 1,
      alt: "Viewer's Choice",
      link: "#viewers-choice",
      image: "https://documents.iplt20.com//ipl/assets/images/viewers-choice-new.png", 
      // Fallback gradient just in case the image doesn't load immediately
      fallbackBg: "from-[#1c3882] to-[#0e1d45]" 
    },
    {
      id: 2,
      alt: "Fan Poll",
      link: "#fan-poll",
      image: "https://documents.iplt20.com//ipl/assets/images/fan-poll-new.png",
      fallbackBg: "from-[#0e4896] to-[#0a2754]"
    },
    {
      id: 3,
      alt: "Fantasy",
      link: "#fantasy",
      image: "https://documents.iplt20.com//ipl/assets/images/dont-just-watch-new.png",
      fallbackBg: "from-[#2b1875] to-[#120738]"
    }
  ];

  return (
    <div className="bg-[#0b1426] w-full py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-8 tracking-wide">
          Engagement Zone
        </h2>

        {/* Responsive Grid Container: 
          1 column on phones, 2 on small tablets, 3 on desktops 
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          {engagementData.map((card) => (
            <a 
              key={card.id} 
              href={card.link}
              // 'group' class is required for the child hover effects to work
              // 'aspect-square' keeps the cards perfectly square at all screen sizes
              className={`relative block w-full aspect-square rounded-2xl overflow-hidden shadow-lg group bg-gradient-to-br ${card.fallbackBg}`}
            >
              
              {/* Background Graphic */}
              <img 
                src={card.image} 
                alt={card.alt} 
                // Image slowly zooms in when the user hovers over the card
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />

              {/* Arrow Icon in Top Right */}
              {/* The arrow slides diagonally on hover for a sleek, modern feel */}
              <div className="absolute top-4 right-4 md:top-6 md:right-6">
                <FaArrowRight className="text-white text-2xl drop-shadow-md group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>

            </a>
          ))}

        </div>
      </div>
    </div>
  );
};

export default EngagementZone;