'use client';

import { useState } from 'react';
import { useSection } from '@/lib/hooks';
import Navigation from './navigation';
import Curves from './curves';
import { motion, AnimatePresence } from 'framer-motion';
import Socials from './socials';
import { ANIMATION_DURATION } from '@/lib/constants';
import SectionTitle from './section-title';
import { BubbleText } from './ui/bubble-text';
import { AnimatedHamburgerButton } from './ui/humburger-menu-icon';

export default function Frame() {
 const { sectionIndex } = useSection();
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

 return (
  <div className="w-full h-dvh absolute">
   <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-theme-primary text-theme-background px-4 py-2 rounded"
   >
    Skip to content
   </a>

   <motion.h1
    initial={{ y: -20, opacity: 0 }}
    animate={{
     y: 0,
     opacity: 1,
    }}
    transition={{ duration: ANIMATION_DURATION.MEDIUM, ease: 'easeInOut' }}
    className={`fixed top-5 sm:top-10 left-5 sm:left-10 z-20`}
   >
    <BubbleText className="text-2xl sm:text-4xl" text="Abhiman Panwar" />
   </motion.h1>

   <motion.p
    initial={{ y: 20, opacity: 0 }}
    animate={{
     y: 0,
     opacity: 1,
    }}
    transition={{ duration: ANIMATION_DURATION.MEDIUM, ease: 'easeInOut' }}
    className="2xl:mt-5 fixed bottom-5 sm:bottom-10 left-5 sm:left-10 text-theme-secondary text-lg font-semibold"
   >
    Frontend Developer
   </motion.p>

   <motion.div
    initial={{ scaleY: 0.5, opacity: 0 }}
    animate={{
     scaleY: 1 - (sectionIndex + 1) / 10,
     opacity: 1,
    }}
    transition={{ duration: 0.5, ease: 'easeInOut' }}
    className={`fixed top-[calc(50dvh-(176px/2))] z-20 hidden md:block left-5 sm:left-10 h-44 w-1 rounded-lg bg-theme-primary`}
   />

   <motion.button
    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
    className="fixed top-5 right-16 z-50 lg:hidden"
    whileTap={{ scale: 0.95 }}
   >
    <AnimatedHamburgerButton active={isMobileMenuOpen} />
   </motion.button>

   {/* Mobile navigation overlay */}
   <AnimatePresence>
    {isMobileMenuOpen && (
     <motion.div
      className="fixed inset-0 bg-theme-background z-40 lg:hidden flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.95 }}
      exit={{ opacity: 0 }}
     >
      <Navigation
       isMobile={true}
       closeMobileMenu={() => setIsMobileMenuOpen(false)}
      />
     </motion.div>
    )}
   </AnimatePresence>

   <Socials className="hidden lg:flex right-5 sm:bottom-10 sm:right-10 fixed bottom-5" />
   <Curves />
   <Navigation />
   <SectionTitle />
  </div>
 );
}
