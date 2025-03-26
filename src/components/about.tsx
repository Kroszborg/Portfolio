'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Compass, Terminal } from 'lucide-react';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');
 const [viewportHeight, setViewportHeight] = useState(0);
 const [isMobile, setIsMobile] = useState(false);

 // Update viewport height on resize to handle mobile browsers properly
 useEffect(() => {
  const updateHeight = () => {
   setViewportHeight(window.innerHeight);
   setIsMobile(window.innerWidth < 768);
  };

  updateHeight();
  window.addEventListener('resize', updateHeight);
  window.addEventListener('orientationchange', updateHeight);

  return () => {
   window.removeEventListener('resize', updateHeight);
   window.removeEventListener('orientationchange', updateHeight);
  };
 }, []);

 // Simple fade animation
 const fadeAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
 };

 return (
  <div className="relative flex flex-col w-full h-full max-w-4xl mx-auto px-5 sm:px-6 md:px-8 py-6 md:py-8">
   <div className="w-full flex flex-col h-full">
    {/* About Me Section - Always visible */}
    <div className="mb-6 md:mb-8">
     <div className="text-white space-y-2">
      <h2 className="text-2xl md:text-3xl font-bold text-theme-primary mb-3">
       About Me
      </h2>
      <p className="text-base md:text-lg leading-relaxed">
       I&apos;m{' '}
       <span className="text-theme-primary font-semibold">Abhiman Panwar</span>,
       a passionate frontend developer specializing in creating intuitive,
       performant web experiences with React, Next.js, and TypeScript.
      </p>
     </div>
    </div>

    {/* Tab Navigation - Fixed on smaller screens */}
    <div className="border-b border-theme-accent border-opacity-30 mb-5 sticky top-0 bg-theme-background z-10 py-2 flex-shrink-0">
     <div className="tab-navigation flex justify-between overflow-x-auto no-scrollbar max-w-2xl mx-auto">
      {[
       {
        id: 'skills',
        label: 'Skills',
        icon: <Terminal className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
       {
        id: 'journey',
        label: 'Journey',
        icon: <Compass className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
       {
        id: 'education',
        label: 'Education',
        icon: <Book className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
       {
        id: 'values',
        label: 'Values',
        icon: <Heart className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
       {
        id: 'code',
        label: 'Code',
        icon: <Code className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
      ].map((tab) => (
       <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={`tab-item flex items-center gap-1 px-3 py-2 text-xs sm:text-sm md:text-base whitespace-nowrap transition-all duration-200 relative ${
         activeTab === tab.id
          ? 'text-theme-primary font-medium'
          : 'text-theme-secondary hover:text-theme-primary'
        }`}
       >
        <span className="flex items-center justify-center w-5 h-5">
         {tab.icon}
        </span>
        <span className="hidden sm:inline">{tab.label}</span>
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
    </div>

    {/* Tab Content - Scrollable area that takes remaining height */}
    <div
     className="flex-grow overflow-y-auto custom-scrollbar pr-1 -mr-1 px-1 md:px-2"
     style={{
      maxHeight: viewportHeight
       ? `calc(${viewportHeight}px - ${isMobile ? '220px' : '250px'})`
       : 'calc(100vh - 250px)',
      scrollbarGutter: 'stable',
     }}
    >
     <AnimatePresence mode="wait">
      {/* Skills Section */}
      {activeTab === 'skills' && (
       <motion.div
        key="skills"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="space-y-4 pb-6"
       >
        {SKILLS.map((skillCategory, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-4 rounded-lg border border-theme-accent border-opacity-20"
         >
          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-theme-primary mb-3 flex items-center">
           {skillCategory.category}
           <span className="ml-2 text-xs bg-theme-accent bg-opacity-30 text-theme-secondary px-2 py-1 rounded-full">
            {skillCategory.items.length}
           </span>
          </h3>
          <div className="flex flex-wrap gap-2">
           {skillCategory.items.map((skill, i) => (
            <span
             key={i}
             className="bg-theme-background px-3 py-1 rounded-full text-theme-primary text-xs sm:text-sm"
            >
             {skill}
            </span>
           ))}
          </div>
         </div>
        ))}
       </motion.div>
      )}

      {/* Journey Section */}
      {activeTab === 'journey' && (
       <motion.div
        key="journey"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="space-y-4 pb-6"
       >
        <div className="relative border-l-2 border-theme-accent pl-5 py-2 ml-2">
         {[
          { year: '2025', title: 'WebAlora', description: 'Website Developer' },
          {
           year: '2025',
           title: 'StepNex Technologies',
           description: 'Frontend Developer Intern',
          },
          {
           year: '2024',
           title: 'The Waiter Company',
           description: 'Frontend Developer Intern',
          },
          {
           year: '2023',
           title: 'Started B.Tech',
           description: 'IT, Manipal University',
          },
         ].map((item, index) => (
          <div key={index} className="mb-6 last:mb-0 relative">
           <div className="absolute -left-[22px] mt-1 h-4 w-4 rounded-full bg-theme-primary border-2 border-theme-accent"></div>
           <div className="flex flex-col">
            <div className="text-sm sm:text-base font-medium text-theme-secondary">
             {item.year}
            </div>
            <div className="text-base sm:text-lg md:text-xl font-bold text-theme-primary mt-1">
             {item.title}
            </div>
            <div className="text-white text-sm sm:text-base mt-1">
             {item.description}
            </div>
           </div>
          </div>
         ))}
        </div>
       </motion.div>
      )}

      {/* Education Section */}
      {activeTab === 'education' && (
       <motion.div
        key="education"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="bg-theme-accent bg-opacity-20 p-5 rounded-lg pb-5"
       >
        <div className="flex items-start gap-4">
         <div className="w-12 h-12 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center flex-shrink-0">
          <Book className="h-6 w-6 text-theme-primary" />
         </div>
         <div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-theme-primary">
           B.Tech in Information Technology
          </h3>
          <p className="text-theme-secondary text-xs sm:text-sm mt-1">
           Manipal University Jaipur, 2023-2027
          </p>
          <div className="mt-4 space-y-2">
           <p className="text-white text-sm sm:text-base">
            • Focusing on web technologies and software engineering
           </p>
           <p className="text-white text-sm sm:text-base">
            • Coursework: Data Structures, Web Development, UI/UX
           </p>
          </div>
         </div>
        </div>
       </motion.div>
      )}

      {/* Values Section */}
      {activeTab === 'values' && (
       <motion.div
        key="values"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6"
       >
        {[
         {
          title: 'Clean Code',
          description: 'Writing maintainable, readable code',
          icon: <Code className="h-5 w-5" />,
         },
         {
          title: 'User-Centered Design',
          description: 'Interfaces that prioritize user needs',
          icon: <Heart className="h-5 w-5" />,
         },
         {
          title: 'Continuous Learning',
          description: 'Always exploring new technologies',
          icon: <Book className="h-5 w-5" />,
         },
         {
          title: 'Attention to Detail',
          description: 'Ensuring every pixel is perfect',
          icon: <Terminal className="h-5 w-5" />,
         },
        ].map((value, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-4 rounded-lg border border-theme-accent border-opacity-10"
         >
          <div className="flex items-center gap-3 mb-2">
           <div className="w-8 h-8 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center text-theme-primary">
            {value.icon}
           </div>
           <h3 className="text-base sm:text-lg md:text-xl font-semibold text-theme-primary">
            {value.title}
           </h3>
          </div>
          <p className="text-white text-sm sm:text-base">{value.description}</p>
         </div>
        ))}
       </motion.div>
      )}

      {/* Code Style Section */}
      {activeTab === 'code' && (
       <motion.div
        key="code"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="bg-theme-accent bg-opacity-20 p-5 rounded-lg pb-5"
       >
        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-theme-primary mb-3">
         My Coding Philosophy
        </h3>
        <div className="space-y-4 text-white text-sm sm:text-base">
         <p>
          I believe that code should be not just functional but beautiful. My
          approach is guided by these principles:
         </p>

         <div className="pl-4 border-l-3 border-theme-accent py-3 bg-theme-accent bg-opacity-10 rounded-r-lg">
          <p className="italic text-theme-secondary">
           &quot;Simplicity is the ultimate sophistication.&quot;
          </p>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="bg-theme-accent bg-opacity-10 p-4 rounded-lg">
           <p className="text-theme-primary font-semibold mb-2">
            Component-based
           </p>
           <p>Building modular, reusable pieces</p>
          </div>
          <div className="bg-theme-accent bg-opacity-10 p-4 rounded-lg">
           <p className="text-theme-primary font-semibold mb-2">
            Strong typing
           </p>
           <p>Using TypeScript for better quality</p>
          </div>
         </div>
        </div>
       </motion.div>
      )}
     </AnimatePresence>
    </div>

    {/* Decorative element - Always at the bottom */}
    <div className="w-full flex justify-center mt-4 mb-2 flex-shrink-0">
     <div className="w-16 h-0.5 bg-theme-primary opacity-50"></div>
    </div>
   </div>
  </div>
 );
}
