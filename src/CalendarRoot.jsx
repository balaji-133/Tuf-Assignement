import React, { useState } from 'react';
import { addMonths, subMonths, format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';

const CalendarRoot = ({ themeColor }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0, 1));
  const [direction, setDirection] = useState(1);
  
  // State for start and end day range mapping
  const [rangeData, setRangeData] = useState({ start: null, end: null });
  const [activeNoteDate, setActiveNoteDate] = useState(null);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentDate(prev => newDirection > 0 ? addMonths(prev, 1) : subMonths(prev, 1));
    setActiveNoteDate(null);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-12 w-full max-w-4xl calendar-3d-wrapper relative h-[80vh] md:h-[600px]">
      
      <AnimatePresence>
        {activeNoteDate && (
           <NotesPanel 
             activeDate={activeNoteDate} 
             onClose={() => {
                setActiveNoteDate(null);
                // Force a microscopic re-render trigger on the Grid to catch the localStorage update for "Important" dots
                setCurrentDate(new Date(currentDate.getTime())); 
             }}
             themeColor={themeColor}
           />
        )}
      </AnimatePresence>

      <motion.div 
        className="glass-panel w-full h-full flex flex-col p-6 rounded-3xl relative overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex justify-between items-center mb-8 px-2 z-20">
           <div className="flex flex-col">
             <span className="text-[color:var(--theme-primary)] font-semibold tracking-widest text-sm uppercase">
               {format(currentDate, 'yyyy')}
             </span>
             <h2 className="text-3xl md:text-5xl font-black text-white/90 uppercase tracking-tight">
               {format(currentDate, 'MMMM')}
             </h2>
           </div>
           
           <div className="flex gap-4">
             <button 
               onClick={() => paginate(-1)} 
               className="p-3 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 transition backdrop-blur-md"
             >
               <ChevronLeft className="text-white" />
             </button>
             <button 
               onClick={() => paginate(1)} 
               className="p-3 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 transition backdrop-blur-md"
             >
               <ChevronRight className="text-white" />
             </button>
           </div>
        </div>

        {/* 3D Page Flip Container - Wall calendar flip on X axis */}
        <div className="relative flex-1 perspective-1000">
           <AnimatePresence initial={false} custom={direction} mode="popLayout">
             <motion.div
               key={currentDate.toString()}
               custom={direction}
               variants={flipVariants}
               initial="enter"
               animate="center"
               exit="exit"
               transition={{ type: "spring", stiffness: 100, damping: 20 }}
               className="w-full h-full transform-style-3d origin-top absolute inset-0"
             >
               <CalendarGrid 
                 currentDate={currentDate} 
                 rangeData={rangeData} 
                 setRangeData={setRangeData}
                 onDateSelect={(date) => setActiveNoteDate(date)}
                 themeColor={themeColor}
               />
             </motion.div>
           </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// 3D paper flip animation on X axis (flipping up like a wall calendar)
const flipVariants = {
  enter: (direction) => ({
    // If going forward in time, the new page comes down from the top 
    // If going backwards, the old page flipped up reveals the previous page behind it
    rotateX: direction > 0 ? -90 : 90,
    y: direction > 0 ? -100 : 100,
    opacity: 0,
    boxShadow: "0px -20px 50px rgba(0,0,0,0)"
  }),
  center: {
    rotateX: 0,
    y: 0,
    opacity: 1,
    boxShadow: "0px 10px 40px -10px rgba(0,0,0,0.5)"
  },
  exit: (direction) => ({
    rotateX: direction < 0 ? -90 : 90,
    y: direction < 0 ? -100 : 100,
    opacity: 0,
    boxShadow: "0px -20px 50px rgba(0,0,0,0)"
  })
};

export default CalendarRoot;
