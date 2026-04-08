import React from 'react';
import { format } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroImg from '../assets/hero_image.png'; // Ensure image name matches

const HeroImage = ({ currentDate, onMonthChange }) => {
  return (
    <div className="relative w-full h-[320px] md:h-[400px] overflow-hidden rounded-t-sm group">
      {/* Background Image */}
      <img 
        src={heroImg} 
        alt="Calendar Hero" 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] ease-out group-hover:scale-105"
      />
      
      {/* The geometric overlay mimicking the design */}
      <svg className="absolute bottom-0 left-0 w-full h-[150px] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        {/* White bottom overlay ensuring smooth merge with rest of calendar */}
        <polygon fill="white" points="0,100 100,100 100,60 50,100 0,60" />
        {/* Blue geometric shapes */}
        <polygon fill="#2395d3" points="0,40 50,80 0,60" />
        <polygon fill="#2395d3" points="50,80 100,30 100,60" />
      </svg>

      {/* Month & Year Text sitting on the top-right blue polygon */}
      <div className="absolute bottom-[30px] right-[40px] text-right text-white z-10 flex flex-col items-end">
        <span className="text-xl md:text-2xl font-light tracking-wide">{format(currentDate, 'yyyy')}</span>
        <div className="flex items-center gap-2">
           <button 
             onClick={() => onMonthChange(-1)} 
             className="text-white hover:text-gray-200 transition-colors p-1"
             aria-label="Previous Month"
           >
             <ChevronLeft size={24} />
           </button>
           <span className="text-3xl md:text-4xl font-extrabold tracking-widest leading-none drop-shadow-md">
             {format(currentDate, 'MMMM').toUpperCase()}
           </span>
           <button 
             onClick={() => onMonthChange(1)} 
             className="text-white hover:text-gray-200 transition-colors p-1"
             aria-label="Next Month"
           >
             <ChevronRight size={24} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
