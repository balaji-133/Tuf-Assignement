import React, { useState, useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';
import { Palette } from 'lucide-react';
import HeroSection from './HeroSection';
import CalendarRoot from './CalendarRoot';
import heroImg from './assets/hero_image.png';

const THEME_IMAGES = [
  heroImg,
  "https://images.unsplash.com/photo-1542273917363-3b1817f69a5d?auto=format&fit=crop&w=1400&q=80", // Deep forest green
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80", // Purple abstraction
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"  // Beach/Sand bright
];

function App() {
  const [themeColor, setThemeColor] = useState('#3b82f6');
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const fac = new FastAverageColor();
    const img = new Image();
    img.src = THEME_IMAGES[imageIndex];
    img.crossOrigin = "Anonymous";
    
    img.onload = () => {
      try {
        const color = fac.getColor(img);
        setThemeColor(color.hex);
        // Automatically inject theme tokens to CSS scope
        document.documentElement.style.setProperty('--theme-primary', color.hex);
        document.documentElement.style.setProperty('--theme-glow', `rgba(${color.value[0]}, ${color.value[1]}, ${color.value[2]}, 0.5)`);
      } catch (e) {
        console.warn("Could not extract color from image");
      }
    };
  }, [imageIndex]);

  const cycleTheme = () => {
    setImageIndex(prev => (prev + 1) % THEME_IMAGES.length);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white">
      <HeroSection imageSrc={THEME_IMAGES[imageIndex]} />
      
      {/* Theme Switching Button */}
      <div className="absolute top-6 right-6 z-50">
         <button 
           onClick={cycleTheme}
           className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 transition-all font-semibold text-sm shadow-xl active:scale-95"
         >
           <Palette size={16} /> Theme Shift
         </button>
      </div>

      <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center pointer-events-none p-4 md:p-12 lg:p-24">
        <div className="pointer-events-auto w-full h-full max-w-[1200px] flex flex-col md:flex-row justify-end items-center relative">
          <CalendarRoot themeColor={themeColor} />
        </div>
      </div>
    </div>
  );
}

export default App;
