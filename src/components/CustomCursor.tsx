"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  // Spring configurations for trail effect
  const spring1 = { stiffness: 400, damping: 28 };
  const spring2 = { stiffness: 250, damping: 25 };
  const spring3 = { stiffness: 150, damping: 22 };

  const x1 = useSpring(mouseX, spring1);
  const y1 = useSpring(mouseY, spring1);
  const x2 = useSpring(mouseX, spring2);
  const y2 = useSpring(mouseY, spring2);
  const x3 = useSpring(mouseX, spring3);
  const y3 = useSpring(mouseY, spring3);

  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
      
      const target = e.target as HTMLElement;
      const isLink = !!target.closest('[data-live-link="true"]');
      setIsHovering(isLink);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-[100]">
      <motion.div 
        style={{ x: x1, y: y1 }} 
        animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
        className="absolute w-8 h-8 rounded-full border border-[#00f0ff]/80 mix-blend-screen shadow-[0_0_10px_rgba(0,240,255,0.5)]" 
      />
      <motion.div 
        style={{ x: x2, y: y2 }} 
        animate={{ opacity: isHovering ? 0.7 : 0, scale: isHovering ? 0.75 : 0.3 }}
        className="absolute w-8 h-8 rounded-full border border-[#00f0ff]/50 mix-blend-screen" 
      />
      <motion.div 
        style={{ x: x3, y: y3 }} 
        animate={{ opacity: isHovering ? 0.4 : 0, scale: isHovering ? 0.5 : 0.1 }}
        className="absolute w-8 h-8 rounded-full border border-[#00f0ff]/30 mix-blend-screen bg-[#00f0ff]/10" 
      />
    </div>
  );
}
