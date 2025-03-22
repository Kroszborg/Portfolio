'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSection } from '@/lib/hooks';
import { ANIMATION_DURATION, SECTIONS } from '@/lib/constants';
import { Direction } from '@/lib/types';
import { useState, useEffect } from 'react';

export default function Section() {
 const { sectionIndex, navigationDirection } = useSection();
 const [isLoading, setIsLoading] = useState(false);
 const variants = {
  enter: (direction: Direction) => ({
   opacity: 0,
   y: direction === 'down' ? 30 : -30, // Smaller shift on mobile
  }),
  center: { opacity: 1, y: 0 },
  exit: (direction: 'up' | 'down') => ({
   opacity: 0,
   y: direction === 'down' ? -30 : 30, // Smaller shift on mobile
  }),
 };

 useEffect(() => {
  setIsLoading(true);
  const timer = setTimeout(() => setIsLoading(false), 300);
  return () => clearTimeout(timer);
 }, [sectionIndex]);

 useEffect(() => {
  // Reset scroll position when section changes
  window.scrollTo(0, 0);

  // Store section's scroll position for potential restoration
  const sectionElement = document.querySelector('.section-content');
  if (sectionElement) {
   sectionElement.scrollTop = 0;
  }
 }, [sectionIndex]);

 return (
  <div className="h-full flex items-center justify-center bg-theme-background">
   {isLoading && (
    <motion.div
     className="absolute inset-0 z-50 flex items-center justify-center"
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     exit={{ opacity: 0 }}
    >
     {/* Custom loader matching your design language */}
     <div className="w-12 h-12 border-4 border-theme-primary border-t-transparent rounded-full animate-spin" />
    </motion.div>
   )}
   <AnimatePresence mode="wait" custom={navigationDirection}>
    <motion.main
     key={sectionIndex}
     variants={variants}
     initial="enter"
     animate="center"
     exit="exit"
     custom={navigationDirection}
     transition={{
      duration: ANIMATION_DURATION.MEDIUM,
      damping: 10,
      stiffness: 100,
     }}
     className="flex items-center justify-center h-full section-content"
    >
     {SECTIONS[sectionIndex].content}
    </motion.main>
   </AnimatePresence>
  </div>
 );
}