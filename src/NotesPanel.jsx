import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { X, Save, Star } from 'lucide-react';

const NotesPanel = ({ activeDate, onClose, themeColor }) => {
  const [note, setNote] = useState('');
  const [isImportant, setIsImportant] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  
  const dateKey = format(activeDate, 'yyyy-MM-dd');

  useEffect(() => {
    const saved = localStorage.getItem(`calendar_cine_note_${dateKey}`);
    if (saved) setNote(saved);
    
    const imp = localStorage.getItem(`calendar_important_${dateKey}`);
    setIsImportant(imp === 'true');
  }, [dateKey]);

  const toggleImportant = () => {
    const newVal = !isImportant;
    setIsImportant(newVal);
    localStorage.setItem(`calendar_important_${dateKey}`, newVal.toString());
    // Trigger window event if we wanted to auto-update grid without re-mount
  };

  const handleSave = () => {
    localStorage.setItem(`calendar_cine_note_${dateKey}`, note);
    setSaveStatus('Saved!');
    setTimeout(() => {
       setSaveStatus('');
       onClose(); // Optional: close panel on save
    }, 1000);
  };

  return (
    <motion.div 
      className="absolute z-50 left-0 md:left-[-350px] top-0 w-full md:w-[320px] h-full md:h-auto md:min-h-[400px] glass-panel rounded-3xl p-6 flex flex-col shadow-2xl"
      initial={{ opacity: 0, scale: 0.8, x: 50, rotateX: -30 }}
      animate={{ opacity: 1, scale: 1, x: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8, x: 50, rotateX: -30 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      style={{
        boxShadow: `0 20px 40px -10px var(--theme-glow), inset 0 0 0 1px rgba(255,255,255,0.1)`
      }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Focus Note</h3>
          <p className="text-[color:var(--theme-primary)] font-medium text-sm mt-1">
            {format(activeDate, 'EEEE, MMMM do yyyy')}
          </p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X size={18} className="text-white" />
        </button>
      </div>

      <div className="flex gap-2 mb-4">
         <button 
           onClick={toggleImportant}
           className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
             isImportant 
               ? 'bg-amber-400 text-amber-900 shadow-[0_0_10px_rgba(251,191,36,0.5)]' 
               : 'bg-white/10 text-white/70 hover:bg-white/20'
           }`}
         >
           <Star size={14} className={isImportant ? 'fill-amber-900' : ''} />
           {isImportant ? 'Vital Date' : 'Mark Important'}
         </button>
      </div>

      <div className="flex-1 relative w-full h-full group mb-4">
        <textarea
          className="absolute inset-0 w-full h-full bg-transparent resize-none outline-none text-white/90 text-lg leading-relaxed placeholder-white/30 font-light"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Capture your thoughts for this specific date..."
          autoFocus
          spellCheck="false"
        />
      </div>
      
      <div className="flex justify-between items-center mt-2">
        <div className="text-sm text-green-400 font-medium h-5">
           {saveStatus}
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[color:var(--theme-primary)] hover:brightness-110 text-white font-semibold transition shadow-lg active:scale-95"
        >
          <Save size={16} /> Save Note
        </button>
      </div>
    </motion.div>
  );
};

export default NotesPanel;
