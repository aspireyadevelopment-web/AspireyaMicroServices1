import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function AnimatedHeroTitle() {
  const words1 = "Build Your".split(" ");
  const words2 = "Future with".split(" ");
  
  // Hover state for interactive character effects
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const wordVariants: any = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#1e293b] leading-tight select-none"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      id="hero-animated-title-container"
    >
      <div className="flex flex-wrap gap-x-3 gap-y-1 items-center">
        {words1.map((word, wIdx) => (
          <motion.span
            key={`w1-${wIdx}`}
            variants={wordVariants}
            className="inline-block"
          >
            {word}
          </motion.span>
        ))}
        
        <motion.span
          variants={wordVariants}
          className="inline-block relative text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7]"
          style={{ textShadow: "none" }}
        >
          Future
          <motion.span 
            className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-[#f97316] to-[#a855f7] rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          />
        </motion.span>

        {words2.map((word, wIdx) => {
          if (word === "Future") return null;
          return (
            <motion.span
              key={`w2-${wIdx}`}
              variants={wordVariants}
              className="inline-block text-[#1e293b]"
            >
              {word}
            </motion.span>
          );
        })}

        {/* ASPIREYA - The main brand, animated uniquely */}
        <motion.span
          variants={wordVariants}
          className="inline-block relative cursor-pointer"
          onMouseEnter={() => setHoveredIndex(999)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <span className="text-[#1e293b] relative z-10 font-black tracking-wide inline-flex">
            {"Aspireya".split("").map((char, charIdx) => (
              <motion.span
                key={charIdx}
                className="inline-block"
                animate={{
                  y: hoveredIndex === 999 ? [0, -8, 0] : 0,
                  color: hoveredIndex === 999 ? ["#FF7A00", "#A855F7", "#FF7A00"] : undefined
                }}
                transition={{
                  duration: 0.4,
                  delay: charIdx * 0.04,
                  ease: "easeInOut",
                  repeat: hoveredIndex === 999 ? Infinity : 0,
                  repeatType: "reverse"
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          
          {/* Backing neon aura removed for light theme */}
        </motion.span>
      </div>
    </motion.div>
  );
}
