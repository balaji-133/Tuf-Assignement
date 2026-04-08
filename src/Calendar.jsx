import React, { useState, useEffect, useRef } from 'react';
import { format, addMonths, subMonths } from 'date-fns';
import gsap from 'gsap';
import HeroImage from './components/HeroImage';
import DateGrid from './components/DateGrid';
import NotesPanel from './components/NotesPanel';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0, 1));
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const calendarRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      calendarRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  const handleMonthChange = (amount) => {
    // Content fade animation
    gsap.to(contentRef.current, {
      opacity: 0, scale: 0.98, duration: 0.2, onComplete: () => {
        setCurrentDate(amount > 0 ? addMonths(currentDate, amount) : subMonths(currentDate, Math.abs(amount)));
        gsap.to(contentRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
      }
    });
  };

  const handleDateClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else if (day < startDate) {
      setStartDate(day);
    } else {
      setEndDate(day);
    }
  };

  return (
    <div 
      ref={calendarRef}
      className="relative w-full max-w-[600px] mx-auto bg-white calendar-shadow rounded-sm flex flex-col mt-8"
    >
      {/* Top wire ring binding (decorative) purely HTML/CSS */}
      <div className="absolute top-[-10px] left-0 w-full z-20 flex justify-center space-x-[12px] opacity-80 pl-[5px]">
         {[...Array(24)].map((_, i) => (
           <div key={i} className="relative w-1.5 h-6 rounded-full bg-gray-800 shadow-sm border border-gray-600">
             <div className="absolute top-0 w-full h-[50%] bg-[#333] rounded-full shadow-inner"></div>
           </div>
         ))}
      </div>

      <HeroImage currentDate={currentDate} onMonthChange={handleMonthChange} />

      <div ref={contentRef} className="flex flex-col md:flex-row p-6 md:p-10 pt-2 md:pt-4">
        {/* Left: Notes area */}
        <div className="w-full md:w-1/3 pr-0 md:pr-6 mb-6 md:mb-0">
          <NotesPanel currentDate={currentDate} />
        </div>
        
        {/* Right: Date Grid */}
        <div className="w-full md:w-2/3">
          <DateGrid 
            currentDate={currentDate} 
            startDate={startDate} 
            endDate={endDate} 
            onDateClick={handleDateClick} 
          />
        </div>
      </div>
    </div>
  );
};

export default Calendar;
