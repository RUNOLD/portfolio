"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const physics = { damping: 20, mass: 1, stiffness: 50 }; // Weighty, not snappy
  const spring = useSpring(scrollY, physics);
  const y = useTransform(spring, (value) => -value);
  
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  const calculateHeight = useCallback(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, []);

  useEffect(() => {
    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    
    // A fallback periodic check to ensure dynamic content uses right height
    const interval = setInterval(calculateHeight, 1000);
    return () => {
      window.removeEventListener("resize", calculateHeight);
      clearInterval(interval);
    };
  }, [calculateHeight]);

  return (
    <>
      <div style={{ height: contentHeight }} />
      <motion.div
        ref={contentRef}
        style={{ y }}
        className="fixed top-0 left-0 right-0 w-full will-change-transform"
      >
        {children}
      </motion.div>
    </>
  );
}
