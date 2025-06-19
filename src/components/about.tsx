'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Terminal } from 'lucide-react';
import { useSection } from '@/lib/hooks';
import { Sections } from '@/lib/types';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');
 const contentRef = useRef<HTMLDivElement>(null);
 const { sectionIndex } = useSection();
 const touchStartY = useRef<number | null>(null);
 const [isMobile, setIsMobile] = useState(false);

 // Check if device is mobile
 useEffect(() => {
  const checkMobile = () => {
   setIsMobile(window.innerWidth < 768);
  };
  checkMobile();
  window.addEventListener('resize', checkMobile);
  return () => window.removeEventListener('resize', checkMobile);
 }, []);

 // Reset scroll position when section changes
 useEffect(() => {
  if (contentRef.current) {
   contentRef.current.scrollTop = 0;
  }
 }, [activeTab]);

 // Handle section transitions
 useEffect(() => {
  if (sectionIndex !== Sections.About) {
   setActiveTab('skills');
  }
 }, [sectionIndex]);

 const fadeAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
 };

 const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
  if (!isMobile) return;

  touchStartY.current = e.touches[0].clientY;
  const el = e.currentTarget;
  const isAtTop = el.scrollTop <= 0;
  const isAtBottom =
   Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) < 1;

  if (!isAtTop && !isAtBottom) {
   e.stopPropagation();
  }
 };

 const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
  if (!isMobile || !touchStartY.current) return;

  const currentY = e.touches[0].clientY;
  const deltaY = touchStartY.current - currentY;
  const el = e.currentTarget;
  const isAtTop = el.scrollTop <= 0;
  const isAtBottom =
   Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) < 1;

  // Allow section navigation only at edges and in the correct direction
  if ((isAtTop && deltaY < 0) || (isAtBottom && deltaY > 0)) {
   return;
  }

  // Otherwise prevent section navigation
  e.stopPropagation();
 };

 return (
  <section className="relative w-full h-[100dvh] bg-theme-background">
   <div className="w-full h-full max-w-4xl mx-auto px-4 pt-16 flex flex-col">
    {/* About Me Section */}
    <motion.div
     initial={{ opacity: 0, y: 20 }}
     animate={{ opacity: 1, y: 0 }}
     className="py-6 flex-shrink-0"
    >
     <h2 className="text-xl md:text-2xl font-bold text-theme-primary mb-3">
      About Me
     </h2>
     <p className="text-sm md:text-base text-theme-secondary leading-relaxed">
      I&apos;m{' '}
      <span className="text-theme-primary font-semibold">Abhiman Panwar</span>,
      a passionate frontend developer specializing in creating intuitive,
      performant web experiences with React, Next.js, and TypeScript.
     </p>
    </motion.div>

    {/* Tab Navigation */}
    <div className="flex justify-center mb-6 flex-shrink-0 bg-theme-background sticky top-16 z-10">
     {[
      { id: 'skills', label: 'Skills', icon: <Terminal className="h-4 w-4" /> },
     ].map((tab) => (
      <button
       key={tab.id}
       onClick={() => setActiveTab(tab.id)}
       className={`flex items-center gap-2 px-4 py-2.5 relative transition-all duration-200
                ${
                 activeTab === tab.id
                  ? 'text-theme-primary font-medium'
                  : 'text-theme-secondary hover:text-theme-primary'
                }`}
      >
       {tab.icon}
       <span className="text-sm">{tab.label}</span>
       {activeTab === tab.id && (
        <motion.div
         className="absolute bottom-0 left-0 right-0 h-0.5 bg-theme-primary"
         layoutId="activeTab"
         transition={{ duration: 0.2 }}
        />
       )}
      </button>
     ))}
    </div>

    {/* Scrollable Content Area */}
    <div
     ref={contentRef}
     className={`flex-1 overflow-y-auto custom-scrollbar ${
      isMobile ? 'overscroll-contain' : ''
     }`}
     style={{
      touchAction: isMobile ? 'pan-y pinch-zoom' : 'auto',
      WebkitOverflowScrolling: 'touch',
     }}
     onTouchStart={handleTouchStart}
     onTouchMove={handleTouchMove}
    >
     <AnimatePresence mode="wait">
      <motion.div key={activeTab} {...fadeAnimation} className="py-4 pb-16">
       {activeTab === 'skills' && (
        <div className="grid grid-cols-1 gap-4">
         {SKILLS.map((skillCategory, index) => (
          <motion.div
           key={index}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: index * 0.1 }}
           className="bg-theme-accent/10 px-4 py-3 rounded-lg border border-theme-accent/10"
          >
           <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-theme-primary flex items-center gap-2">
             {skillCategory.category}
             <span className="px-1.5 py-0.5 text-xs rounded-full bg-theme-accent/20 text-theme-secondary">
              {skillCategory.items.length}
             </span>
            </h3>
           </div>
           <div className="flex flex-wrap gap-2">
            {skillCategory.items.map((skill, i) => (
             <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="px-2 py-1 bg-theme-accent/5 rounded-md text-theme-primary text-xs hover:bg-theme-accent/20 transition-colors"
             >
              {skill}
             </motion.span>
            ))}
           </div>
          </motion.div>
         ))}
        </div>
       )}
      </motion.div>
     </AnimatePresence>
    </div>
   </div>
  </section>
 );
}
