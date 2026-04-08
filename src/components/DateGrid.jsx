import React, { useMemo } from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isToday, 
  isSameDay, isWithinInterval, isBefore 
} from 'date-fns';

const DateGrid = ({ currentDate, startDate, endDate, onDateClick }) => {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 }); // Monday start
    const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  return (
    <div className="w-full select-none">
      <div className="grid grid-cols-7 gap-y-2 mb-4">
        {weekDays.map((day, idx) => (
          <div 
            key={day} 
            className={`text-center text-xs font-bold tracking-wider ${
              idx >= 5 ? 'text-brand' : 'text-calendar-text'
            }`}
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((day, idx) => {
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isWeekend = day.getDay() === 0 || day.getDay() === 6; // Sunday or Saturday
          
          let stateClass = '';
          const isStart = startDate && isSameDay(day, startDate);
          const isEnd = endDate && isSameDay(day, endDate);
          const inRange = startDate && endDate && isWithinInterval(day, {
            start: isBefore(startDate, endDate) ? startDate : endDate,
            end: isBefore(startDate, endDate) ? endDate : startDate
          });

          if (isStart || isEnd) {
            stateClass = 'bg-brand text-white font-bold rounded-md shadow-md transform scale-110 z-10';
          } else if (inRange) {
            stateClass = 'bg-blue-100 text-brand font-medium';
          } else {
            // Hover styling for normal days
            stateClass = 'hover:bg-gray-100 rounded-md transition-colors';
          }

          let textClass = 'text-calendar-text';
          if (!isCurrentMonth) textClass = 'text-gray-300 pointer-events-none';
          else if (isWeekend && !isStart && !isEnd && !inRange) textClass = 'text-brand font-semibold';
          else if (isStart || isEnd) textClass = 'text-white';
          else if (inRange) textClass = 'text-brand';

          return (
            <div 
              key={day.toString()} 
              className={`h-10 w-full flex items-center justify-center cursor-pointer text-sm ${stateClass}`}
              onClick={() => isCurrentMonth && onDateClick(day)}
            >
              <span className={textClass}>
                {format(day, 'd')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DateGrid;
