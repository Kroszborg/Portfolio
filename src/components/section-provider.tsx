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
 

 const delayTransition = useCallback(() => {
  return new Promise<void>((resolve) => {
   setTimeout(() => {
    setIsTransitioning(false);
    setCanScroll(true);
    resolve();
   }, TRANSITION_DURATION);
  });
 }, []);

 const handleMainSectionChange = useCallback((direction: Direction) => {
  setSectionIndex((prevIndex) => {
   const newIndex =
    direction === 'down'
     ? Math.min(prevIndex + 1, SECTIONS.length - 1)
     : Math.max(prevIndex - 1, 0);
   return newIndex;
  });
 }, []);

 

 const updateCurrentSection = useCallback(
  async (direction: Direction) => {
   if (isTransitioning) return;
   setIsTransitioning(true);
   setCanScroll(false);

   if (sectionIndex === Sections.Works) {
    setSubsectionIndex((prevSubIndex) => {
     const newSubIndex =
      direction === 'down' ? prevSubIndex + 1 : prevSubIndex - 1;

     if (newSubIndex >= WORK_SUBSECTIONS) {
      setSubsectionIndex(0);
      setSectionIndex(Sections.Projects); // Move to Projects section
      return 0;
     } else if (newSubIndex < 0) {
      setSubsectionIndex(0);
      setSectionIndex(Sections.Home);
      return 0;
     }

     return newSubIndex;
    });
   } else if (sectionIndex === Sections.Projects) {
    setSubsectionIndex((prevSubIndex) => {
     const newSubIndex =
      direction === 'down' ? prevSubIndex + 1 : prevSubIndex - 1;

     if (newSubIndex >= PROJECT_SUBSECTIONS) {
      setSubsectionIndex(0);
      setSectionIndex(Sections.About); // Move to About section
      return 0;
     } else if (newSubIndex < 0) {
      setSubsectionIndex(WORK_SUBSECTIONS - 1);
      setSectionIndex(Sections.Works);
      return WORK_SUBSECTIONS - 1;
     }

     return newSubIndex;
    });
   } else if (sectionIndex === Sections.About && direction === 'up') {
    setSectionIndex(Sections.Projects);
    setSubsectionIndex(PROJECT_SUBSECTIONS - 1);
   } else if (sectionIndex === Sections.About && direction === 'down') {
    setSectionIndex(Sections.Experience);
    setSubsectionIndex(0);
   } else if (sectionIndex === Sections.Experience && direction === 'up') {
    setSectionIndex(Sections.About);
    setSubsectionIndex(0);
   } else {
    setSubsectionIndex(0);
    handleMainSectionChange(direction);
   }

   await delayTransition();
  },
  [sectionIndex, isTransitioning, handleMainSectionChange, delayTransition]
 );

 // eslint-disable-next-line react-hooks/exhaustive-deps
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

    // Debounce the scroll event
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

 useEffect(() => {
  const handleTouchStart = (event: TouchEvent) => {
   setTouchStartY(event.touches[0].clientY);
   setTouchStartX(event.touches[0].clientX);
  };

  if (matchMedia('(pointer: fine)').matches) {
   window.addEventListener('wheel', handleScroll, { passive: true });
   return () => window.removeEventListener('wheel', handleScroll);
  } else {
   window.addEventListener('touchstart', handleTouchStart, { passive: true });
   window.addEventListener('touchend', handleTouchEnd, { passive: true });
   return () => {
    window.removeEventListener('touchstart', handleTouchStart);
    window.removeEventListener('touchend', handleTouchEnd);
   };
  }
 }, [handleScroll, handleTouchEnd]);

 const handleNavigation = useCallback(
  (newIndex: number) => {
   // Set direction first
   setNavigationDirection(newIndex > sectionIndex ? 'down' : 'up');

   // Set the section index
   setSectionIndex(newIndex);

   // No need to reset subsectionIndex here as the components will handle it themselves
  },
  [sectionIndex]
 );

 // Then in the component transitions, make sure it's working:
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
    setSubsectionIndex,
    navigationDirection,
    isTransitioning,
   }}
  >
   {children}
  </SectionContext.Provider>
 );
};