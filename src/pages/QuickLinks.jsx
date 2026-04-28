import React from 'react';
import { FaRegCalendarAlt, FaChartBar, FaChartLine, FaUsers } from 'react-icons/fa';

const QuickLinks = () => {
  // We store the data in an array so it is easy to map over and update later
  const linksData = [
    {
      id: 1,
      title: "Fixtures & Results",
      icon: <FaRegCalendarAlt className="text-3xl text-gray-800" />,
      link: "#"
    },
    {
      id: 2,
      title: "Points Table",
      icon: <FaChartBar className="text-3xl text-gray-800" />,
      link: "#"
    },
    {
      id: 3,
      title: "Overall Stats",
      icon: <FaChartLine className="text-3xl text-gray-800" />,
      link: "#"
    },
    {
      id: 4,
      title: "All Teams",
      icon: <FaUsers className="text-3xl text-gray-800" />,
      link: "#"
    }
  ];

  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0b1426] mb-10 tracking-wide">
          What Are You Looking For?
        </h2>

        {/* Responsive Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {linksData.map((item) => (
            /* Outer Box: 
               We skew this box by -12 degrees to get the slanted edges.
               We also add a border and hover effects here.
            */
            <a 
              key={item.id}
              href={item.link}
              className="block group bg-white border border-gray-300 py-5 px-6 rounded-sm transform -skew-x-12 hover:border-[#ef4123] hover:shadow-md transition-all duration-300"
            >
              
              {/* Inner Content: 
                 We skew this back by +12 degrees so the text and icons stand up straight! 
                 If we didn't do this, the text would be slanted.
              */}
              <div className="flex items-center justify-center gap-4 transform skew-x-12">
                
                {/* Icon wrapper for hover color transition */}
                <div className="group-hover:text-[#ef4123] transition-colors duration-300">
                  {/* Clone element lets us override the icon's color class on hover */}
                  {React.cloneElement(item.icon, { className: "text-3xl group-hover:text-[#ef4123] transition-colors duration-300" })}
                </div>
                
                {/* Title */}
                <span className="text-lg font-normal italic text-[#0b1426] group-hover:text-[#ef4123] transition-colors duration-300">
                  {item.title}
                </span>

              </div>
            </a>
          ))}

        </div>
      </div>
    </div>
  );
};

export default QuickLinks;