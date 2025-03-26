'use client';

import { useSection } from '@/lib/hooks';
import { Sections } from '@/lib/types';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Home, Briefcase, Code, User, Star, MessageSquare } from 'lucide-react';

export default function MobileBottomNav() {
 const { sectionIndex, setSectionIndex } = useSection();
 const [isVisible, setIsVisible] = useState(false);

 // Only show on mobile devices
 useEffect(() => {
  const checkIsMobile = () => {
   const isMobile = window.innerWidth < 768;
   setIsVisible(isMobile);
  };

  checkIsMobile();
  window.addEventListener('resize', checkIsMobile);

  return () => {
   window.removeEventListener('resize', checkIsMobile);
  };
 }, []);

 if (!isVisible) return null;

 const navigationItems = [
  { icon: <Home size={20} />, label: 'Home', section: Sections.Home },
  { icon: <Briefcase size={20} />, label: 'Works', section: Sections.Works },
  { icon: <Code size={20} />, label: 'Projects', section: Sections.Projects },
  { icon: <User size={20} />, label: 'About', section: Sections.About },
  { icon: <Star size={20} />, label: 'Exp', section: Sections.Experience },
  {
   icon: <MessageSquare size={20} />,
   label: 'Contact',
   section: Sections.Contact,
  },
 ];

 return (
  <div className="md:hidden fixed-ios-bottom z-50 flex items-center justify-around bg-theme-background bg-opacity-80 backdrop-blur-md border-t border-theme-accent border-opacity-20">
   {navigationItems.map((item) => (
    <button
     key={item.label}
     onClick={() => setSectionIndex(item.section)}
     className="flex flex-col items-center justify-center py-2 px-1 touch-active"
     aria-label={`Go to ${item.label} section`}
    >
     <div className="relative">
      {item.icon}
      {sectionIndex === item.section && (
       <motion.div
        layoutId="bottomNavIndicator"
        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-theme-primary rounded-full"
        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
       />
      )}
     </div>
     <span
      className={`text-[10px] mt-1 ${
       sectionIndex === item.section
        ? 'text-theme-primary font-medium'
        : 'text-theme-secondary'
      }`}
     >
      {item.label}
     </span>
    </button>
   ))}
  </div>
 );
}
