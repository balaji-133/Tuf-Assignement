import React, { useRef } from 'react';
import { useMouse } from 'react-use';
import { motion } from 'framer-motion';

const HeroSection = ({ imageSrc }) => {
  const ref = useRef(null);
  const { elX, elY, elW, elH } = useMouse(ref);

  // Calculate normalized mouse position (-1 to 1)
  // If elW or elH is 0 (first render), fallback to 0
  const normX = elW === 0 ? 0 : (elX / elW) * 2 - 1;
  const normY = elH === 0 ? 0 : (elY / elH) * 2 - 1;

  // Reduced parallax effect to feel cinematic, not dizzying.
  // Move opposite to mouse direction.
  const xOffset = normX * -15; 
  const yOffset = normY * -15;

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-zinc-900">
      <motion.div 
        className="absolute inset-[-5%] w-[110%] h-[110%]"
        animate={{ x: xOffset, y: yOffset }}
        transition={{ type: "spring", stiffness: 50, damping: 20, mass: 1 }}
      >
        <div 
          className="w-full h-full bg-cover bg-center animate-breathe"
          style={{ backgroundImage: `url(${imageSrc})` }}
        />
        {/* Dramatic Vignette / Dark gradient overlay to blend into the app and keep calendar readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
      </motion.div>
    </div>
  );
};

export default HeroSection;
