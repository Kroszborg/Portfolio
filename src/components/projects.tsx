'use client';

import React, { useEffect } from 'react';
import { useSection } from '@/lib/hooks';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ANIMATION_DURATION, PROJECTS_ITEMS } from '@/lib/constants';
import { ExternalLink } from 'lucide-react';
import { Sections } from '@/lib/types';

export default function Projects() {
 const { sectionIndex, subsectionIndex, setSubsectionIndex, isTransitioning } =
  useSection();

 // Force reset to the first project (index 0) when component mounts or when switching to Projects section
 useEffect(() => {
  // Only reset when we're on the Projects section
  if (sectionIndex === Sections.Projects) {
   // Force reset to first project (MetaMorpher)
   setSubsectionIndex(0);
  }
 }, [sectionIndex, setSubsectionIndex]);

 // Always use the first project as fallback
 const safeIndex =
  subsectionIndex < PROJECTS_ITEMS.length && subsectionIndex >= 0
   ? subsectionIndex
   : 0;
 const { cover, title, subject, description, demoLink, techStack } =
  PROJECTS_ITEMS[safeIndex];

 const overlayVariants = (delay: number) => ({
  initial: { width: '0%', originX: 0 },
  animate: {
   width: ['0%', '100%', '0%'],
   transition: {
    duration: ANIMATION_DURATION.MEDIUM * 2,
    times: [0, 0.5, 1],
    ease: 'easeInOut',
    delay,
   },
  },
 });

 const overlayColors = [
  'bg-theme-primary',
  'bg-theme-background',
  'bg-theme-primary',
 ];

 // For debugging
 console.log(
  'Projects section rendered with subsectionIndex:',
  subsectionIndex
 );
 console.log('Using project at safeIndex:', safeIndex);
 console.log('Project title:', title);

 return (
  <div className="relative flex items-center justify-center mx-auto px-5">
   <div className="relative flex flex-col lg:flex-row items-center justify-center">
    <div className="relative border-theme-accent border-[6px] sm:border-[8px] md:border-[12px] overflow-hidden rounded-2xl md:rounded-3xl">
     <Image
      priority
      loading="eager"
      width={920}
      height={540}
      src={cover}
      alt={`${title} cover`}
      className="w-full 2xl:w-[920px] xl:w-[720px] lg:w-[540px] md:max-h-[540px] max-h-[360px] object-contain"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw"
     />

     {overlayColors.map((color, index) => (
      <motion.div
       key={`image-overlay-${safeIndex}-${index}`}
       initial="initial"
       animate="animate"
       custom={index * 0.2}
       variants={overlayVariants(index * 0.2)}
       className={`absolute inset-0 h-full ${color} z-[${20 - index}]`}
       style={{ originX: 0 }}
      />
     ))}
    </div>

    <div className="relative flex flex-col md:max-w-lg lg:w-96 pt-5 pb-5 pr-4 lg:px-9 lg:pt-10 border-theme-accent lg:border-2 lg:right-28 rounded-3xl z-10">
     <h4 className="text-sm lg:text-lg text-theme-primary mb-1 lg:mb-3">
      {subject}
     </h4>
     <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
     <p className="h-auto sm:h-20 text-white mb-8 font-semibold">
      {description}
     </p>
     <div className="flex flex-wrap gap-2 mb-4 lg:mb-8">
      {techStack.map((tech, index) => (
       <span
        key={index}
        className="bg-theme-background border-theme-primary border rounded-2xl text-theme-primary px-3 py-1 text-xs font-semibold"
       >
        {tech}
       </span>
      ))}
     </div>

     <div className="flex gap-4">
      {demoLink && (
       <Link
        href={demoLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 text-center border border-theme-primary hoverable transition-all delay-0 hover:tracking-widest font-bold text-theme-primary text-sm px-6 py-2 rounded-xl ${
         isTransitioning ? '' : 'z-30 relative'
        }`}
       >
        <ExternalLink className="w-4 h-4" />
        <span>Live Demo</span>
       </Link>
      )}
     </div>

     <div className="absolute inset-0 h-full rounded-3xl bg-theme-background -z-10 lg:shadow-2xl" />
     <div className="absolute inset-0 h-full rounded-3xl mt-1 lg:mt-0 lg:overflow-hidden z-10">
      {overlayColors.map((color, index) => (
       <motion.div
        key={`info-overlay-${safeIndex}-${index}`}
        initial="initial"
        animate="animate"
        custom={index * 0.1}
        variants={overlayVariants(index * 0.1)}
        className={`absolute lg:rounded-3xl inset-0 h-full ${color} z-[${
         20 - index
        }]`}
        style={{ originX: 0 }}
       />
      ))}
     </div>

     <div className="absolute w-full h-full rounded-3xl bg-theme-accent hidden lg:block right-5 top-5 -z-20" />
    </div>
   </div>
  </div>
 );
}
