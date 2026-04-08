import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const NotesPanel = ({ currentDate }) => {
  const monthKey = format(currentDate, 'yyyy-MM');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    // Load notes when month changes
    const savedNotes = localStorage.getItem(`calendar_notes_${monthKey}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes('');
    }
  }, [monthKey]);

  const handleChange = (e) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(`calendar_notes_${monthKey}`, val);
  };

  return (
    <div className="w-full flex justify-end">
      {/* Container aligning lines to the right text area */}
      <div className="w-full max-w-[200px]">
        <h3 className="text-xs font-bold text-calendar-text mb-4 uppercase tracking-wider">Notes</h3>
        <div className="relative h-48 w-full group">
          {/* Lined paper effect using repeating linear gradient */}
          <div 
            className="absolute inset-0 pointer-events-none" 
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, #e5e7eb 23px, #e5e7eb 24px)',
              backgroundSize: '100% 24px',
              marginTop: '4px' // aligns lines with textarea text
            }}
          ></div>
          <textarea
            className="absolute inset-0 w-full h-full bg-transparent resize-none outline-none text-sm text-gray-700 leading-[24px] rounded scrollbar-hide z-10 transition-colors focus:bg-white/50"
            style={{ lineHeight: '24px', paddingTop: '4px' }}
            value={notes}
            onChange={handleChange}
            placeholder="Write notes here..."
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  );
};

export default NotesPanel;
