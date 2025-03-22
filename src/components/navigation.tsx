'use client';

import { useSection } from '@/lib/hooks';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
 ANIMATION_DURATION,
 SECTIONS,
 WORK_SUBSECTIONS,
 PROJECT_SUBSECTIONS,
} from '@/lib/constants';
import { generateUniqueTitleSections } from '@/lib/utils';
import { Sections } from '@/lib/types';
import Socials from './socials';

const sectionNavigationOptions = generateUniqueTitleSections(SECTIONS);

export default function Navigation({
 isMobile = false,
 closeMobileMenu = () => {},
}) {
 const { sectionIndex, subsectionIndex, setSectionIndex, setSubsectionIndex } =
  useSection();

 const [isHidden, setIsHidden] = useState(true);

 useEffect(() => {
  if (!isMobile) {
   setIsHidden(window.innerWidth < 1024);
  }
 }, [isMobile]);

 const toggle = () => {
  setIsHidden((prev) => !prev);
 };

 const handleSectionClick = (index: number) => {
  setSectionIndex(index);
  if (isMobile) {
   closeMobileMenu();
  }
 };

 return (
  <nav
   className={`fixed top-5 sm:top-10 right-5 sm:right-10 z-[999] transition-colors items-start flex gap-5 ${
    isMobile ? 'w-full h-full justify-center items-center' : ''
   }`}
  >
   <AnimatePresence>
    {(!isHidden || isMobile) && (
     <motion.aside
      className={`${
       isMobile ? 'flex' : 'hidden lg:flex'
      } flex-col items-start gap-4 relative`}
      initial="hidden"
      animate="visible"
      exit="hidden"
     >
      <motion.div
       className="absolute left-[-16px] color-transition w-1 h-1 rounded-full bg-theme-primary"
       variants={indicatorVariants}
       initial="hidden"
       animate="visible"
       custom={sectionNavigationOptions.indexOf(
        sectionNavigationOptions.findLast(
         (option) => option.index <= sectionIndex
        ) as (typeof sectionNavigationOptions)[number]
       )}
       exit="exit"
      />

      {sectionNavigationOptions.map((section, i) => (
       <motion.div
        key={section.title}
        className="relative w-28 group hoverable"
       >
        <motion.button
         custom={i}
         variants={buttonVariants}
         initial="hidden"
         animate="visible"
         exit="exit"
         type="button"
         onClick={() => handleSectionClick(section.index)}
         className={isMobile ? 'text-xl' : ''}
        >
         <span className="group-hover:tracking-widest transition-all delay-0 text-theme-primary px-2 py-1">
          {section.title}
         </span>
        </motion.button>

        <AnimatePresence>
         {section.title === 'Works' && sectionIndex === Sections.Works && (
          <div className="flex ml-2 mt-1 space-x-1 absolute">
           {[...Array(WORK_SUBSECTIONS)].map((_, subIndex) => (
            <motion.button
             onClick={() => setSubsectionIndex(subIndex)}
             key={subIndex}
             initial={{ width: '4px', opacity: 0.5 }}
             animate={{
              width: subsectionIndex === subIndex ? '28px' : '16px',
              opacity: subsectionIndex === subIndex ? 1 : 0.5,
             }}
             exit={{ width: '4px', opacity: 0.5 }}
             transition={{
              duration: ANIMATION_DURATION.MEDIUM,
              ease: 'easeInOut',
             }}
             className="h-1 rounded-full bg-theme-primary"
            />
           ))}
          </div>
         )}

         {section.title === 'Projects' &&
          sectionIndex === Sections.Projects && (
           <div className="flex ml-2 mt-1 space-x-1 absolute">
            {[...Array(PROJECT_SUBSECTIONS)].map((_, subIndex) => (
             <motion.button
              onClick={() => setSubsectionIndex(subIndex)}
              key={subIndex}
              initial={{ width: '4px', opacity: 0.5 }}
              animate={{
               width: subsectionIndex === subIndex ? '28px' : '16px',
               opacity: subsectionIndex === subIndex ? 1 : 0.5,
              }}
              exit={{ width: '4px', opacity: 0.5 }}
              transition={{
               duration: ANIMATION_DURATION.MEDIUM,
               ease: 'easeInOut',
              }}
              className="h-1 rounded-full bg-theme-primary"
             />
            ))}
           </div>
          )}
        </AnimatePresence>
       </motion.div>
      ))}

      {isMobile && <Socials className="py-2 mt-8" />}
     </motion.aside>
    )}
   </AnimatePresence>

   {!isMobile && (
    <div
     onClick={toggle}
     className="flex flex-col z-30 justify-around w-10 h-8 cursor-pointer group"
    >
     {[0, 1, 2].map((i) => (
      <motion.div
       key={i}
       className="h-1 rounded-full group-hover:animate-grow bg-theme-primary"
       variants={buttonVariants}
       initial="hidden"
       animate="visible"
       custom={i}
       style={{ animationDelay: `${i * 150}ms` }}
      />
     ))}
    </div>
   )}
  </nav>
 );
}

const buttonVariants = {
 hidden: { opacity: 0, x: 20 },
 visible: (i: number) => ({
  opacity: 1,
  x: 0,
  transition: {
   delay: i * 0.2,
   duration: ANIMATION_DURATION.MEDIUM,
  },
 }),
 exit: {
  opacity: 0,
  x: 20,
  transition: { duration: ANIMATION_DURATION.MEDIUM },
 },
};

const indicatorVariants = {
 hidden: { opacity: 0, y: -10 },
 visible: (i: number) => ({
  opacity: 1,
  x: 0,
  y: i * 40 + 12,
  transition: {
   type: 'spring',
   stiffness: 300,
   damping: 30,
   duration: 0.6,
  },
 }),
 exit: {
  opacity: 0,
  y: -10,
  transition: { duration: ANIMATION_DURATION.MEDIUM },
 },
};
