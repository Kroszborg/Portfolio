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

  
useEffect(() => {
 const loadGlitch = async () => {
  const { PowerGlitch } = await import('powerglitch');

  // Check if mobile
  const isMobileDevice = window.innerWidth < 768;

  // Create optimized config for mobile
  const optimizedConfig = {
   ...glitchConfig,
   ...(isMobileDevice
    ? {
       shake: {
        velocity: 5, // Reduced for mobile
        amplitudeX: 0.1,
        amplitudeY: 0.1,
       },
       slice: {
        count: 3, // Fewer slices for mobile
        velocity: 5,
        minHeight: 0.02,
        maxHeight: 0.1,
       },
       timing: {
        duration: 7000, // Slightly shorter duration on mobile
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
}, []);

  return (
   <div className="flex flex-col items-center justify-center min-h-screen w-full relative">
    <div className="relative flex items-center justify-center w-full h-[50vh]">
     <div className="absolute inset-0 flex items-center justify-center">
      <Image
       id="cover"
       className="w-52 md:w-72 lg:w-80 object-contain"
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

    <p className="text-2xl mt-10 sm:text-4xl text-white sm:mt-2 text-center relative">
     Let&apos;s create
     <span className="text-theme-primary">
      <i>{` cool `}</i>
     </span>
     stuff together
    </p>
    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-8 sm:mt-5">
     <button
      onClick={() => {
       setSectionIndex(Sections.Contact);
      }}
      className="text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 sm:px-16 md:px-24 py-3 delay-0 hover:px-10 sm:hover:px-20 md:hover:px-28 hoverable active:brightness-80 hover:tracking-widest transition-all duration-500 hover:shadow-2xl shadow-white relative"
     >
      Contact me
     </button>
     <button
      onClick={() => {
       setSectionIndex(Sections.About);
      }}
      className="text-theme-background text-lg rounded-2xl bg-white hover:bg-theme-accent font-semibold hover:text-white px-8 sm:px-16 md:px-24 py-3 delay-0 hover:px-10 sm:hover:px-20 md:hover:px-28 hoverable active:brightness-80 hover:tracking-widest transition-all duration-500 hover:shadow-2xl shadow-white relative"
     >
      About me
     </button>
    </div>
   </div>
  );
}

