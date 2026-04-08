import React, { useMemo, useState, useEffect, useRef } from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, isSameMonth, isToday, 
  isSameDay, isWithinInterval, isBefore, format
} from 'date-fns';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const CalendarGrid = ({ currentDate, rangeData, setRangeData, onDateSelect, themeColor }) => {
  const gridRef = useRef(null);
  const [importantDates, setImportantDates] = useState({});

  // Reload important dates when month changes
  useEffect(() => {
    const loaded = {};
    days.forEach(day => {
      const key = format(day, 'yyyy-MM-dd');
      const isImportant = localStorage.getItem(`calendar_important_${key}`);
      if (isImportant === 'true') {
        loaded[key] = true;
      }
    });
    setImportantDates(loaded);
  }, [currentDate]);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const handlePointerMove = (e) => {
    if (gridRef.current) {
      const rect = gridRef.current.getBoundingClientRect();
      gridRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      gridRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }
  };

  const handleDateClick = (day) => {
    if (!isSameMonth(day, currentDate)) return;

    const { start, end } = rangeData;
    
    // First, trigger notes panel if needed or just handle range
    // If they double click, it can open a note. But we'll tie Note opening to long-press or a tiny button?
    // User requested clear range logic. Let's make single click = range selection. Double click = Note.
    
    // Range logic
    if (!start || (start && end)) {
      setRangeData({ start: day, end: null });
    } else if (start && !end) {
      if (isBefore(day, start)) {
        setRangeData({ start: day, end: start });
      } else {
        setRangeData({ start, end: day });
      }
    }
  };

  const handleDoubleClick = (day) => {
    if (isSameMonth(day, currentDate)) {
      onDateSelect(day); // Opens sticky note
    }
  };

  return (
    <div 
      ref={gridRef}
      className="w-full h-full relative group select-none flex flex-col pt-4"
      onPointerMove={handlePointerMove}
    >
      {/* Reduced glow radius from 400px to 200px */}
      <div className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(200px circle at var(--mouse-x) var(--mouse-y), var(--theme-glow), transparent 40%)`,
          borderRadius: '24px'
        }}
      />
      
      <div className="grid grid-cols-7 gap-y-2 mb-2 z-10">
        {weekDays.map((day, i) => (
          <div key={day} className={`text-center text-xs font-semibold tracking-widest ${i === 6 ? 'text-red-400' : 'text-white/40'}`}>
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-x-2 gap-y-4 z-10 flex-1 content-start">
        {days.map((day) => {
          const isCurrentMonth = isSameMonth(day, currentDate);
          if (!isCurrentMonth) {
            return <div key={day.toString()} className="h-10 w-full" />;
          }

          const { start, end } = rangeData;
          const isStart = start && isSameDay(day, start);
          const isEnd = end && isSameDay(day, end);
          let inRange = false;
          
          if (start && end) {
            inRange = isWithinInterval(day, { start, end }) && !isStart && !isEnd;
          }

          const isSunday = day.getDay() === 0;
          const key = format(day, 'yyyy-MM-dd');
          const isImp = importantDates[key];

          return (
             <div key={key} className="relative flex justify-center items-center">
               {/* Visual link for ranges */}
               {inRange && (
                 <div className="absolute inset-y-2 -inset-x-0 bg-[color:var(--theme-glow)] opacity-40 -z-10 rounded-sm" />
               )}
               {(isStart && end) && (
                 <div className="absolute inset-y-2 left-1/2 right-[0px] bg-[color:var(--theme-glow)] opacity-40 -z-10 rounded-l-md" />
               )}
               {(isEnd && start) && (
                 <div className="absolute inset-y-2 right-1/2 left-[0px] bg-[color:var(--theme-glow)] opacity-40 -z-10 rounded-r-md" />
               )}

               <div 
                  onClick={() => handleDateClick(day)}
                  onDoubleClick={() => handleDoubleClick(day)}
                  className={twMerge(
                    clsx(
                      "relative h-12 w-12 md:h-14 md:w-14 flex items-center justify-center rounded-xl text-lg font-medium transition-all duration-200 cursor-pointer",
                      "hover:bg-white/10 hover:scale-110 hover:shadow-lg hover:z-20 border border-transparent",
                      isToday(day) && !isStart && !isEnd && !inRange ? "border-white/30" : "",
                      (isStart || isEnd) ? 'bg-[color:var(--theme-primary)] text-white scale-110 shadow-[0_0_20px_var(--theme-glow)] z-20' : '',
                      (!isStart && !isEnd && isSunday) ? 'text-red-400' : (!isStart && !isEnd ? 'text-white/90' : ''),
                      inRange ? 'text-white font-bold scale-105' : ''
                    )
                  )}
               >
                 <span>{format(day, 'd')}</span>
                 
                 {/* Decorative marks container */}
                 <div className="absolute bottom-1 flex gap-1 items-center justify-center pointer-events-none">
                    {isSunday && <div className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                    {isImp && <div className="w-2 h-2 rounded-full border border-yellow-300 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />}
                 </div>
               </div>
             </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
