import React from 'react';

const Footer = () => {
  // Organizing links into a structured array for clean rendering
  const footerSections = [
    {
      title: "TEAM",
      links: [
        "Chennai Super Kings", "Delhi Capitals", "Gujarat Titans", 
        "Kolkata Knight Riders", "Lucknow Super Giants", "Mumbai Indians", 
        "Punjab Kings", "Rajasthan Royals", "Royal Challengers Bengaluru", 
        "Sunrisers Hyderabad"
      ]
    },
    {
      title: "ABOUT",
      links: [
        "About Us", "Anti Corruption Code", "Anti Doping Rules", 
        "TUE Application Form", "Anti Discrimination Code", 
        "Clothing And Equipment Regulations", 
        "Code Of Conduct For Players And Teams Officials", 
        "News Access Regulations", "Image Use Terms"
      ]
    },
    {
      title: "GUIDELINES",
      links: [
        "IPL Code Of Conduct For Match Officials", 
        "Brand And Protection Guidelines", "Governing Council", 
        "Match Playing Conditions", "PMOA Minimum Standard", 
        "Suspect Action Policy"
      ]
    },
    {
      title: "CONTACT",
      links: [
        "Contact Us", "Sponsorship", "Privacy Policy", "Terms & Conditions"
      ]
    }
  ];

  return (
    <footer className="bg-[#0b1426] w-full relative overflow-hidden pt-16 ">
      
      {/* Decorative Right Edge Graphic */}
      {/* Replace the src with the actual burst graphic from the site */}
      {/* <div className="absolute right-[-5%] top-0 h-full w-[300px] md:w-[400px] lg:w-[500px] opacity-80 pointer-events-none z-0">
        <img 
          src="https://www.iplt20.com/assets/images/placeholder-bg.jpg" 
          alt="IPL Decoration" 
          className="w-full h-full object-cover object-left" 
        />
      </div> */}

      <div className="max-w-7xl ml-50 px-6 sm:px-8 relative z-10 pb-16">
        
        {/* Main Links Grid */}
        {/* We use lg:w-[85%] to leave empty space on the right for the graphic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 w-full lg:w-[85%]">
          
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col">
              {/* Column Heading */}
              <h3 className="text-white font-bold text-lg mb-6 tracking-wide uppercase">
                {section.title}
              </h3>
              
              {/* Links List */}
              <ul className="flex flex-col space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-[#95a8d3] hover:text-white transition-colors text-sm font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#050914] py-5 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center flex justify-center items-center">
          <p className="text-white text-xs md:text-sm font-bold tracking-wide">
            Copyright © IPL 2026 All Rights Reserved.
          </p>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;