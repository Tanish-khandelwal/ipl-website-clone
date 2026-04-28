import React from 'react';

const Sponsors = () => {
  return (
    <div className="bg-white w-full py-12 lg:py-16 relative overflow-hidden">
      
      {/* Decorative Edge Graphics (Simulating the colorful swooshes) */}
      <div className="absolute top-0 -left-10 lg:left-0 w-32 md:w-48 h-full opacity-60 pointer-events-none flex flex-col justify-start gap-12 -translate-x-1/2">
         <div className="h-6 w-[200%] bg-gradient-to-r from-pink-500 to-orange-400 rounded-full rotate-[-30deg] origin-left"></div>
         <div className="h-6 w-[200%] bg-gradient-to-r from-yellow-500 to-green-400 rounded-full rotate-[-30deg] origin-left translate-x-4"></div>
      </div>
      <div className="absolute top-0 -right-10 lg:right-0 w-32 md:w-48 h-full opacity-60 pointer-events-none flex flex-col justify-end gap-12 translate-x-1/2 mb-20">
         <div className="h-6 w-[200%] bg-gradient-to-l from-orange-500 to-yellow-400 rounded-full rotate-[30deg] origin-right"></div>
         <div className="h-6 w-[200%] bg-gradient-to-l from-green-500 to-emerald-400 rounded-full rotate-[30deg] origin-right -translate-x-4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* --- TIER 1: TITLE SPONSOR --- */}
        <div className="flex flex-col items-center mb-10">
          <span className="text-[10px] md:text-xs font-bold text-[#0b1426] tracking-widest uppercase mb-4">
            Title Sponsor
          </span>
          <div className="h-20 md:h-28 flex items-center justify-center">
            {/* Tata Logo */}
            <img 
              src="https://www.iplt20.com/assets/images/new-sponsor-tata-logo.png" 
              alt="Tata" 
              className="h-full w-auto object-contain"
            />
          </div>
        </div>

        {/* Thin Divider Line */}
        <div className="w-full max-w-4xl mx-auto border-t border-gray-200 mb-8"></div>

        {/* --- TIER 2: PREMIER PARTNERS --- */}
        <div className="flex flex-col items-center mb-12">
          <span className="text-[10px] md:text-xs font-bold text-[#0b1426] tracking-widest uppercase mb-6">
            Premier Partners
          </span>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24">
            
            {/* AngelOne */}
            <div className="h-10 md:h-12 flex items-center">
               <img src="https://www.iplt20.com/assets/images/new-sponsor-angelone-logo.png" alt="AngelOne" className="h-full w-auto object-contain" />
            </div>
            
            {/* RuPay */}
            <div className="h-10 md:h-14 flex items-center">
               <img src="https://www.iplt20.com/assets/images/new-sponsor-rupay-logo.png" alt="RuPay" className="h-full w-auto object-contain" />
            </div>

            {/* Google */}
            <div className="h-10 md:h-12 flex items-center gap-2">
               <img src="https://www.iplt20.com/assets/images/new-sponsor-googleai-logo.png" alt="Google" className="h-full w-auto object-contain" />
               <div className="border border-gray-300 rounded-full px-3 py-1 flex items-center gap-1 bg-gradient-to-r from-blue-50/50 to-green-50/50">
                  <span className="text-[10px] font-bold text-gray-700">AI Mode</span>
               </div>
            </div>

          </div>
        </div>

        {/* Thin Divider Line */}
        <div className="w-full mx-auto border-t border-gray-200 mb-8"></div>

        {/* --- TIER 3: OTHER PARTNERS --- */}
        {/* Uses grid to stack on mobile, and divide-x to create the vertical lines on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-10 lg:gap-y-0 lg:divide-x divide-gray-200 items-center justify-center pt-4">
          
          {/* Umpire Partner */}
          <div className="flex flex-col items-center justify-center px-4 h-full">
            <span className="text-[10px] font-bold text-[#0b1426] tracking-wider uppercase mb-4 text-center leading-tight">
              Umpire<br/>Partner
            </span>
            <div className="h-14 md:h-16 flex items-center justify-center w-full">
              <img src="https://www.iplt20.com/assets/images/new-sponsor-wondercement-logo.png" alt="Wonder Cement" className="h-full w-auto object-contain" />
            </div>
          </div>

          {/* Strategic Timeout */}
          <div className="flex flex-col items-center justify-center px-4 h-full">
            <span className="text-[10px] font-bold text-[#0b1426] tracking-wider uppercase mb-4 text-center leading-tight">
              Strategic<br/>Timeout Partner
            </span>
            <div className="h-10 md:h-12 flex items-center justify-center w-full">
              <img src="https://www.iplt20.com/assets/images/new-sponsor-ceat-logo.png" alt="CEAT" className="h-full w-auto object-contain" />
            </div>
          </div>

          {/* Good Times Partner */}
          <div className="flex flex-col items-center justify-center px-4 h-full col-span-2 md:col-span-1">
            <span className="text-[10px] font-bold text-[#0b1426] tracking-wider uppercase mb-4 text-center leading-tight">
              Good Times<br/>Partner
            </span>
            <div className="h-16 md:h-20 flex items-center justify-center w-full">
              <img src="https://scontent.fjai1-2.fna.fbcdn.net/v/t39.30808-1/307040141_391512963195431_3652387951894215361_n.jpg?stp=c68.0.783.783a_dst-jpg_s200x200_tt6&_nc_cat=102&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=EKhPcAZ9utgQ7kNvwGcyrTZ&_nc_oc=AdpZV8G4f7grq6XvhsCSzpGeHR0Mv3b3dx6XKasAZEX5Vc_xpYAZ4dF820ZOjUynGFrwwExDA_Zy4O8ZK3UEnns9&_nc_zt=24&_nc_ht=scontent.fjai1-2.fna&_nc_gid=750qI09a9eOjNDuro4lMag&_nc_ss=7b289&oh=00_Af017S70fFKnCLjWLGEk4Es5zUzjrtR-41gVu-xjSUuMvg&oe=69F4E218" alt="Kingfisher" className="h-full w-auto object-contain" />
            </div>
          </div>

          {/* Official Broadcaster */}
          <div className="flex flex-col items-center justify-center px-4 h-full">
            <span className="text-[10px] font-bold text-[#0b1426] tracking-wider uppercase mb-4 text-center leading-tight">
              Official<br/>Broadcaster
            </span>
            <div className="h-14 md:h-16 flex items-center justify-center w-full">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS692urGaiySnzjS5fVdqQWnSjky5Hf6VyQEQ&s" alt="Star Sports" className="h-full w-auto object-contain" />
            </div>
          </div>

          {/* Official Digital Streaming */}
          <div className="flex flex-col items-center justify-center px-4 h-full">
            <span className="text-[10px] font-bold text-[#0b1426] tracking-wider uppercase mb-4 text-center leading-tight">
              Official Digital<br/>Streaming Partner
            </span>
            <div className="h-10 md:h-12 flex items-center justify-center w-full">
              <img src="https://www.iplt20.com/assets/images/new-sponsor-jiohotstar-logo.png" alt="JioHotstar" className="h-full w-auto object-contain" />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Sponsors;