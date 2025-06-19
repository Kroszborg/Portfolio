'use client';

import { useSection } from '@/lib/hooks';
import { Sections } from '@/lib/types';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { BubbleText } from './ui/bubble-text';
import { usePowerGlitch } from '@/lib/hooks/use-power-glitch';

const IntroFigure = '/assets/images/abhiman.webp';

export default function Home() {
 const { setSectionIndex } = useSection();
 const [, setIsLoaded] = useState(false);
 const [isMobile, setIsMobile] = useState(false);

 useEffect(() => {
  const checkMobile = () => {
   setIsMobile(window.innerWidth < 768);
  };

  checkMobile();
  window.addEventListener('resize', checkMobile);

  setIsLoaded(true);

  return () => {
   window.removeEventListener('resize', checkMobile);
  };
 }, []);

 // Configure glitch effects based on device
 const coverConfig = {
  timing: {
   duration: isMobile ? 7000 : 2000,
   iterations: Infinity,
  },
  glitchTimeSpan: {
   start: 0.5,
   end: 0.7,
  },
  shake: {
   velocity: isMobile ? 5 : 15,
   amplitudeX: isMobile ? 0.1 : 0.2,
   amplitudeY: isMobile ? 0.1 : 0.2,
  },
  slice: {
   count: isMobile ? 3 : 6,
   velocity: isMobile ? 5 : 15,
   minHeight: 0.02,
   maxHeight: isMobile ? 0.1 : 0.15,
   hueRotate: true,
  },
 };

 const textConfig = {
  ...coverConfig,
  timing: {
   duration: isMobile ? 8000 : 10000,
  },
  shake: {
   velocity: isMobile ? 7 : 10,
   amplitudeX: 0.1,
   amplitudeY: 0.1,
  },
 };

 // Initialize glitch effects
 usePowerGlitch('#cover', coverConfig);
 usePowerGlitch('#text-effect', textConfig);

 return (
  <div className="flex flex-col items-center justify-center w-full h-full overflow-hidden">
   {/* Main content container with proper vertical spacing */}
   <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-6 h-full">
    {/* Top section with image and name */}
    <div className="flex flex-col items-center justify-center w-full relative pt-10 pb-6 sm:pt-0 sm:pb-10">
     {/* Image and text container with responsive sizing */}
     <div className="relative flex items-center justify-center mb-6 sm:mb-10">
      <div className="absolute inset-0 flex items-center justify-center">
       <Image
        id="cover"
        className="w-52 md:w-72 lg:w-80 object-contain"
        src={IntroFigure}
        alt="figure"
        width={320}
        height={320}
        priority
        loading="eager"
       />
      </div>
      <div id="text-effect" className="relative mix-blend-difference">
       <BubbleText
        className="text-[calc(100vw/6)] font-light text-theme-primary"
        text="Abhiman"
       />
      </div>
     </div>

     {/* Tagline with responsive text size */}
     <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white text-center relative mt-4 mb-10 sm:mb-12 px-4 max-w-2xl">
      Let&apos;s create
      <span className="text-theme-primary">
       <i>{` cool `}</i>
      </span>
      stuff together
     </p>
    </div>

    {/* Buttons with responsive layout and fixed width */}
    <div
     className={`flex ${
      isMobile ? 'flex-col' : 'flex-row'
     } gap-4 sm:gap-6 mt-2 sm:mt-0`}
    >
     <button
      onClick={() => setSectionIndex(Sections.Contact)}
      className="w-64 sm:w-72 text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 py-3 delay-0 hoverable active:brightness-80 hover:tracking-widest transition-all duration-500 hover:shadow-2xl shadow-white relative"
     >
      Contact me
     </button>
     <button
      onClick={() => setSectionIndex(Sections.About)}
      className="w-64 sm:w-72 text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 py-3 delay-0 hoverable active:brightness-80 hover:tracking-widest transition-all duration-500 hover:shadow-2xl shadow-white relative"
     >
      About me
     </button>
    </div>
   </div>
  </div>
 );
}
