'use client';

import IntroFigure from '@/assets/images/abhiman.webp';
import { useSection } from '@/lib/hooks';
import { Sections } from '@/lib/types';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { BubbleText } from './ui/bubble-text';

const glitchConfig = {
 playMode: 'always',
 createContainers: true,
 hideOverflow: false,
 timing: {
  duration: 5000,
 },
 glitchTimeSpan: {
  start: 0.5,
  end: 0.7,
 },
 shake: {
  velocity: 15,
  amplitudeX: 0.2,
  amplitudeY: 0.2,
 },
 slice: {
  count: 6,
  velocity: 15,
  minHeight: 0.02,
  maxHeight: 0.15,
  hueRotate: true,
 },
 pulse: false,
};

export default function Home() {
 const { setSectionIndex } = useSection();
 const [, setIsLoaded] = useState(false);
 const [isMobile, setIsMobile] = useState(false);

 useEffect(() => {
  const checkDevice = () => {
   const mobile = window.innerWidth < 768;
   setIsMobile(mobile);

   // Set viewport height fix for iOS
   const vh = window.innerHeight * 0.01;
   document.documentElement.style.setProperty('--vh', `${vh}px`);
  };

  checkDevice();
  window.addEventListener('resize', checkDevice);

  const loadGlitch = async () => {
   const { PowerGlitch } = await import('powerglitch');
   const isMobileDevice = window.innerWidth < 768;

   const optimizedConfig = {
    ...glitchConfig,
    ...(isMobileDevice
     ? {
        shake: {
         velocity: 5,
         amplitudeX: 0.1,
         amplitudeY: 0.1,
        },
        slice: {
         count: 3,
         velocity: 5,
         minHeight: 0.02,
         maxHeight: 0.1,
        },
        timing: {
         duration: 7000,
        },
       }
     : {}),
   };

   PowerGlitch.glitch('#cover', optimizedConfig);
   PowerGlitch.glitch('#text-effect', {
    ...optimizedConfig,
    timing: {
     duration: isMobileDevice ? 8000 : 10000,
    },
    shake: {
     velocity: isMobileDevice ? 7 : 10,
     amplitudeX: 0.1,
     amplitudeY: 0.1,
    },
   });
  };

  loadGlitch();
  setIsLoaded(true);

  // Fix mobile scrolling
  if (window.innerWidth < 768) {
   document.body.style.overflow = 'hidden';
   document.documentElement.style.overflow = 'hidden';
  }

  return () => {
   document.body.style.overflow = '';
   document.documentElement.style.overflow = '';
   window.removeEventListener('resize', checkDevice);
  };
 }, []);

 return (
  <div className="relative flex flex-col items-center justify-center w-full h-full overflow-hidden bg-theme-background">
   <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-6 h-full">
    <div className="flex flex-col items-center justify-center w-full relative pt-10 pb-6 sm:pt-0 sm:pb-10">
     <div className="relative flex items-center justify-center mb-6 sm:mb-10">
      <div className="absolute inset-0 flex items-center justify-center">
       <Image
        id="cover"
        className="w-52 md:w-72 lg:w-80 object-contain transform-gpu"
        src={IntroFigure}
        alt="figure"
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

     <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white text-center relative mt-4 mb-10 sm:mb-12 px-4 max-w-2xl">
      Let&apos;s create
      <span className="text-theme-primary">
       <i>{` cool `}</i>
      </span>
      stuff together
     </p>
    </div>

    <div
     className={`flex ${
      isMobile ? 'flex-col' : 'flex-row'
     } gap-4 sm:gap-6 mt-2 sm:mt-0`}
    >
     <button
      onClick={() => setSectionIndex(Sections.Contact)}
      className="w-64 sm:w-72 text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 py-3 min-h-[44px] transform-gpu transition-all duration-500 active:scale-98 focus:outline-none focus:ring-2 focus:ring-theme-primary"
     >
      Contact me
     </button>
     <button
      onClick={() => setSectionIndex(Sections.About)}
      className="w-64 sm:w-72 text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 py-3 min-h-[44px] transform-gpu transition-all duration-500 active:scale-98 focus:outline-none focus:ring-2 focus:ring-theme-primary"
     >
      About me
     </button>
    </div>
   </div>
  </div>
 );
}
