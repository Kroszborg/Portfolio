'use client';

import React, { createContext, useState, useCallback, useEffect } from 'react';
import {
 Direction,
 SectionColors,
 SectionContextType,
 Sections,
} from '@/lib/types';
import {
 ANIMATION_DURATION,
 SECTION_THEME_MAP,
 SECTIONS,
 WORK_SUBSECTIONS,
 PROJECT_SUBSECTIONS,
} from '@/lib/constants';

export const SectionContext = createContext<SectionContextType | undefined>(
 undefined
);

const TRANSITION_DURATION = ANIMATION_DURATION.MEDIUM * 3000;
const SCROLL_TIMEOUT = 800; // Increased timeout for smoother scrolling

export const SectionProvider = ({
 children,
}: {
 children: React.ReactNode;
}) => {
 const [sectionIndex, setSectionIndex] = useState(Sections.Home);
 const [subsectionIndex, setSubsectionIndex] = useState(0);
 const [canScroll, setCanScroll] = useState(true);
 const [isTransitioning, setIsTransitioning] = useState(false);
 const [navigationDirection, setNavigationDirection] =
  useState<Direction>('down');
 const [touchStartY, setTouchStartY] = useState<number | null>(null);
 const [touchStartX, setTouchStartX] = useState<number | null>(null);
 const [touchMoveY, setTouchMoveY] = useState<number | null>(null);

 // Safely update subsection index (within valid range)
 const safeSetSubsectionIndex = useCallback(
  (newIndex: number) => {
   // Determine max subsections for current section
   let maxSubsections = 0;
   if (sectionIndex === Sections.Works) {
    maxSubsections = WORK_SUBSECTIONS;
   } else if (sectionIndex === Sections.Projects) {
    maxSubsections = PROJECT_SUBSECTIONS;
   }

   // Ensure index is within valid range
   const safeIndex = Math.min(Math.max(0, newIndex), maxSubsections - 1);

   // Update the subsection index
   setSubsectionIndex(safeIndex);
  },
  [sectionIndex]
 );

 // Delay after transitions
 const delayTransition = useCallback(() => {
  return new Promise<void>((resolve) => {
   setTimeout(() => {
    setIsTransitioning(false);
    setCanScroll(true);
    resolve();
   }, TRANSITION_DURATION);
  });
 }, []);

 // Handle section changes
 const handleMainSectionChange = useCallback((direction: Direction) => {
  setSectionIndex((prevIndex) => {
   const newIndex =
    direction === 'down'
     ? Math.min(prevIndex + 1, SECTIONS.length - 1)
     : Math.max(prevIndex - 1, 0);
   return newIndex;
  });
 }, []);

 // Update current section based on navigation direction
 const updateCurrentSection = useCallback(
  async (direction: Direction) => {
   if (isTransitioning) return;
   setIsTransitioning(true);
   setCanScroll(false);

   if (sectionIndex === Sections.Works) {
    const newSubIndex =
     direction === 'down' ? subsectionIndex + 1 : subsectionIndex - 1;

    if (newSubIndex >= WORK_SUBSECTIONS) {
     // Move to Projects section - always start with first project
     setSectionIndex(Sections.Projects);
     setSubsectionIndex(0);
    } else if (newSubIndex < 0) {
     // Move to Home section
     setSectionIndex(Sections.Home);
     setSubsectionIndex(0);
    } else {
     // Stay in Works section, update subsection
     safeSetSubsectionIndex(newSubIndex);
    }
   } else if (sectionIndex === Sections.Projects) {
    const newSubIndex =
     direction === 'down' ? subsectionIndex + 1 : subsectionIndex - 1;

    if (newSubIndex >= PROJECT_SUBSECTIONS) {
     // Move to About section
     setSectionIndex(Sections.About);
     setSubsectionIndex(0);
    } else if (newSubIndex < 0) {
     // Move to Works section, last subsection
     setSectionIndex(Sections.Works);
     setSubsectionIndex(WORK_SUBSECTIONS - 1);
    } else {
     // Stay in Projects section, update subsection
     safeSetSubsectionIndex(newSubIndex);
    }
   } else if (sectionIndex === Sections.About && direction === 'up') {
    // From About to last Project subsection
    setSectionIndex(Sections.Projects);
    setSubsectionIndex(PROJECT_SUBSECTIONS - 1);
   } else if (sectionIndex === Sections.About && direction === 'down') {
    // From About to Experience
    setSectionIndex(Sections.Experience);
    setSubsectionIndex(0);
   } else if (sectionIndex === Sections.Experience && direction === 'up') {
    // From Experience to About
    setSectionIndex(Sections.About);
    setSubsectionIndex(0);
   } else {
    // Default section navigation
    setSubsectionIndex(0);
    handleMainSectionChange(direction);
   }

   await delayTransition();
  },
  [
   sectionIndex,
   subsectionIndex,
   safeSetSubsectionIndex,
   isTransitioning,
   handleMainSectionChange,
   delayTransition,
  ]
 );

 // Scroll handler with throttling
 const handleScroll = useCallback(
  (() => {
   let isThrottled = false;
   return (event: WheelEvent) => {
    // Don't handle scroll if it's during zooming or meta keys are pressed
    if (Math.abs(event.deltaY) < 10 || event.ctrlKey || event.metaKey) {
     return;
    }

    if (isThrottled || !canScroll || isTransitioning) {
     // Prevent page scrolling when we're handling section transitions
     event.preventDefault();
     return;
    }

    isThrottled = true;

    // Determine scroll direction
    const direction = event.deltaY > 0 ? 'down' : 'up';

    setNavigationDirection(direction);
    updateCurrentSection(direction);

    // Prevent default scrolling while we're handling the transition
    event.preventDefault();

    setTimeout(() => {
     isThrottled = false;
    }, SCROLL_TIMEOUT);
   };
  })(),
  [canScroll, isTransitioning, updateCurrentSection]
 );

 const SWIPE_THRESHOLD = 80;

 const handleTouchEnd = useCallback(
  (event: TouchEvent) => {
   if (!canScroll || isTransitioning || touchStartY === null) return;

   const touchEndY = event.changedTouches[0].clientY;
   const touchEndX = event.changedTouches[0].clientX;

   const swipeVertical = touchStartY - touchEndY;
   const swipeHorizontal = touchStartX !== null ? touchStartX - touchEndX : 0;

   // Only handle vertical swipes (ignore mostly horizontal swipes)
   if (
    Math.abs(swipeVertical) > Math.abs(swipeHorizontal) &&
    Math.abs(swipeVertical) > SWIPE_THRESHOLD
   ) {
    const direction = swipeVertical > 0 ? 'down' : 'up';
    setNavigationDirection(direction);
    updateCurrentSection(direction);
   }

   setTouchStartY(null);
   setTouchStartX(null);
  },
  [canScroll, isTransitioning, touchStartY, touchStartX, updateCurrentSection]
 );

 // Setup wheel event listener for desktop
 useEffect(() => {
  if (matchMedia('(pointer: fine)').matches) {
   window.addEventListener('wheel', handleScroll, { passive: false });
   return () => window.removeEventListener('wheel', handleScroll);
  } else {
   const handleTouchStart = (event: TouchEvent) => {
    setTouchStartY(event.touches[0].clientY);
    setTouchStartX(event.touches[0].clientX);
   };

   window.addEventListener('touchstart', handleTouchStart);
   window.addEventListener('touchend', handleTouchEnd);
   return () => {
    window.removeEventListener('touchstart', handleTouchStart);
    window.removeEventListener('touchend', handleTouchEnd);
   };
  }
 }, [handleScroll, handleTouchEnd]);

 // Lock body scroll during transitions
 useEffect(() => {
  if (isTransitioning) {
   // Lock body scroll when transitioning
   document.body.classList.add('prevent-scroll');
  } else {
   // Unlock when done
   document.body.classList.remove('prevent-scroll');
  }

  return () => {
   // Cleanup on unmount
   document.body.classList.remove('prevent-scroll');
  };
 }, [isTransitioning]);

 // Touch events handling
 useEffect(() => {
  // Only on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
   const handleTouchStart = (e: TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
    setTouchStartX(e.touches[0].clientX);
   };

   const handleTouchMove = (e: TouchEvent) => {
    setTouchMoveY(e.touches[0].clientY);

    // Prevent native scrolling
    if (touchStartY !== null) {
     const diff = touchStartY - e.touches[0].clientY;
     if (Math.abs(diff) > 10) {
      e.preventDefault();
     }
    }
   };

   const handleTouchEnd = () => {
    if (touchStartY !== null && touchMoveY !== null) {
     const diff = touchStartY - touchMoveY;

     // Only trigger if swipe is significant
     if (Math.abs(diff) > 50) {
      const direction = diff > 0 ? 'down' : 'up';
      updateCurrentSection(direction);
     }
    }

    setTouchStartY(null);
    setTouchStartX(null);
    setTouchMoveY(null);
   };

   document.addEventListener('touchstart', handleTouchStart, {
    passive: false,
   });
   document.addEventListener('touchmove', handleTouchMove, { passive: false });
   document.addEventListener('touchend', handleTouchEnd, { passive: false });

   return () => {
    document.removeEventListener('touchstart', handleTouchStart);
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
   };
  }
 }, [touchStartY, touchMoveY, updateCurrentSection]);

 // Handle external navigation from UI
 const handleNavigation = useCallback(
  (newIndex: number) => {
   // Set direction first
   setNavigationDirection(newIndex > sectionIndex ? 'down' : 'up');

   // Set the section index
   setSectionIndex(newIndex);

   // Reset subsection index when navigating directly through menu
   setSubsectionIndex(0);
  },
  [sectionIndex]
 );

 // Apply theme colors based on current section and subsection
 useEffect(() => {
  const colorsMap = SECTION_THEME_MAP[sectionIndex];
  let colors: SectionColors;

  if (
   typeof colorsMap === 'object' &&
   sectionIndex === Sections.Works &&
   subsectionIndex in colorsMap
  ) {
   colors = (colorsMap as { [subKey: number]: SectionColors })[subsectionIndex];
  } else if (
   typeof colorsMap === 'object' &&
   sectionIndex === Sections.Projects &&
   subsectionIndex in colorsMap
  ) {
   colors = (colorsMap as { [subKey: number]: SectionColors })[subsectionIndex];
  } else {
   colors = colorsMap as SectionColors;
  }

  if (colors) {
   document.documentElement.style.setProperty(
    '--theme-background',
    colors.background
   );
   document.documentElement.style.setProperty(
    '--theme-primary',
    colors.primary
   );
   document.documentElement.style.setProperty(
    '--theme-secondary',
    colors.secondary
   );
   document.documentElement.style.setProperty('--theme-accent', colors.accent);
  }
 }, [sectionIndex, subsectionIndex]);

 return (
  <SectionContext.Provider
   value={{
    sectionIndex,
    subsectionIndex,
    setSectionIndex: handleNavigation,
    setSubsectionIndex: safeSetSubsectionIndex,
    navigationDirection,
    isTransitioning,
   }}
  >
   {children}
  </SectionContext.Provider>
 );
};
