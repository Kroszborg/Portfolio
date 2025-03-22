'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Compass, Terminal } from 'lucide-react';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');
 const [viewportHeight, setViewportHeight] = useState(0);

 // Update viewport height on resize to handle mobile browsers properly
 useEffect(() => {
  const updateHeight = () => {
   setViewportHeight(window.innerHeight);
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
  <div className="relative flex flex-col w-full h-full min-h-screen p-4 sm:p-6 md:p-8 overscroll-none">
   <div className="w-full max-w-4xl mx-auto flex flex-col h-full pt-24 sm:pt-32 md:pt-40 lg:pt-48">
    {/* About Me Section - Always visible */}
    <div className="mb-3 sm:mb-4 flex-shrink-0">
     <div className="text-white space-y-1">
      <p className="leading-relaxed text-xm sm:text-sm md:text-base lg:text-lg">
       I&apos;m{' '}
       <span className="text-theme-primary font-semibold">Abhiman Panwar</span>,
       a passionate frontend developer specializing in creating intuitive,
       performant web experiences with React, Next.js, and TypeScript.
      </p>

      <p className="leading-relaxed text-xm sm:text-sm md:text-base lg:text-lg">
       Currently at <span className="text-theme-primary">WebAlora</span>, I
       develop websites combining technical excellence with creative
       problem-solving.
      </p>
     </div>
    </div>

    {/* Tab Navigation - Fixed on smaller screens */}
    <div className="border-b border-theme-accent border-opacity-30 mb-3 sticky top-0 bg-theme-background z-10 -mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 py-1 flex-shrink-0">
     <div className="tab-navigation flex justify-between sm:justify-start overflow-x-auto">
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
        label: 'Code Style',
        icon: <Code className="h-3 w-3 sm:h-4 sm:w-4" />,
       },
      ].map((tab) => (
       <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={`tab-item flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 text-2xs sm:text-xs md:text-sm whitespace-nowrap transition-all duration-200 relative ${
         activeTab === tab.id
          ? 'text-theme-primary font-medium'
          : 'text-theme-secondary hover:text-theme-primary'
        }`}
       >
        <span className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5">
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
     className="flex-grow overflow-y-auto custom-scrollbar pr-1 -mr-1"
     style={{
      maxHeight: viewportHeight
       ? `calc(${viewportHeight}px - 220px)`
       : 'calc(100vh - 220px)',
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
        className="space-y-2 pb-4"
       >
        {SKILLS.map((skillCategory, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-2 rounded-lg border border-theme-accent border-opacity-20"
         >
          <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-theme-primary mb-1 flex items-center">
           {skillCategory.category}
           <span className="ml-2 text-2xs bg-theme-accent bg-opacity-30 text-theme-secondary px-1.5 py-0.5 rounded-full">
            {skillCategory.items.length}
           </span>
          </h3>
          <div className="flex flex-wrap gap-1">
           {skillCategory.items.map((skill, i) => (
            <span
             key={i}
             className="bg-theme-background px-1.5 py-0.5 rounded-full text-theme-primary text-2xs sm:text-xs md:text-sm"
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
        className="space-y-2 pb-4"
       >
        <div className="relative border-l-2 border-theme-accent pl-3 py-1 ml-1">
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
          <div key={index} className="mb-3 last:mb-0 relative">
           <div className="absolute -left-[17px] mt-1 h-2.5 w-2.5 rounded-full bg-theme-primary border-2 border-theme-accent"></div>
           <div className="flex flex-col">
            <div className="text-2xs sm:text-xs md:text-sm font-medium text-theme-secondary">
             {item.year}
            </div>
            <div className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-theme-primary">
             {item.title}
            </div>
            <div className="text-white text-2xs sm:text-xs md:text-sm">
             {item.description}
            </div>
           </div>
          </div>
         ))}
        </div>

        <div className="mt-3">
         <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-theme-primary mb-1.5">
          Certifications
         </h3>
         <div className="space-y-1.5">
          <div className="bg-theme-accent bg-opacity-20 p-2 rounded-lg">
           <p className="text-xs sm:text-sm md:text-base font-semibold text-theme-primary">
            Machine Learning Specialization
           </p>
           <p className="text-theme-secondary text-2xs sm:text-xs md:text-sm">
            DeepLearning.AI & Stanford Online, Nov 2024
           </p>
          </div>
          <div className="bg-theme-accent bg-opacity-20 p-2 rounded-lg">
           <p className="text-xs sm:text-sm md:text-base font-semibold text-theme-primary">
            Google Cybersecurity Certificate
           </p>
           <p className="text-theme-secondary text-2xs sm:text-xs md:text-sm">
            Google, Nov 2024
           </p>
          </div>
         </div>
        </div>
       </motion.div>
      )}

      {/* Education Section */}
      {activeTab === 'education' && (
       <motion.div
        key="education"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="bg-theme-accent bg-opacity-20 p-3 rounded-lg pb-3"
       >
        <div className="flex items-start gap-3">
         <div className="w-10 h-10 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center flex-shrink-0">
          <Book className="h-5 w-5 text-theme-primary" />
         </div>
         <div>
          <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-theme-primary">
           B.Tech in Information Technology
          </h3>
          <p className="text-theme-secondary text-2xs sm:text-xs md:text-sm">
           Manipal University Jaipur, 2023-2027
          </p>
          <div className="mt-2 space-y-1">
           <p className="text-white text-2xs sm:text-xs md:text-sm">
            • Focusing on web technologies and software engineering
           </p>
           <p className="text-white text-2xs sm:text-xs md:text-sm">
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
        className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4"
       >
        {[
         {
          title: 'Clean Code',
          description: 'Writing maintainable, readable code',
          icon: <Code className="h-4 w-4" />,
         },
         {
          title: 'User-Centered Design',
          description: 'Interfaces that prioritize user needs',
          icon: <Heart className="h-4 w-4" />,
         },
         {
          title: 'Continuous Learning',
          description: 'Always exploring new technologies',
          icon: <Book className="h-4 w-4" />,
         },
         {
          title: 'Attention to Detail',
          description: 'Ensuring every pixel is perfect',
          icon: <Terminal className="h-4 w-4" />,
         },
        ].map((value, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-2 rounded-lg border border-theme-accent border-opacity-10"
         >
          <div className="flex items-center gap-2 mb-1">
           <div className="w-6 h-6 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center text-theme-primary">
            {value.icon}
           </div>
           <h3 className="text-xs sm:text-sm md:text-base font-semibold text-theme-primary">
            {value.title}
           </h3>
          </div>
          <p className="text-white text-2xs sm:text-xs md:text-sm">
           {value.description}
          </p>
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
        className="bg-theme-accent bg-opacity-20 p-2 sm:p-3 rounded-lg pb-3"
       >
        <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-theme-primary mb-1.5">
         My Coding Philosophy
        </h3>
        <div className="space-y-2 text-white text-2xs sm:text-xs md:text-sm">
         <p>
          I believe that code should be not just functional but beautiful. My
          approach is guided by these principles:
         </p>

         <div className="pl-2 border-l-2 border-theme-accent py-1.5 bg-theme-accent bg-opacity-10 rounded-r-lg">
          <p className="italic text-theme-secondary">
           &quot;Simplicity is the ultimate sophistication.&quot;
          </p>
         </div>

         <div className="grid grid-cols-2 gap-1.5 mt-1.5">
          <div className="bg-theme-accent bg-opacity-10 p-1.5 rounded-lg">
           <p className="text-theme-primary font-semibold text-2xs">
            Component-based
           </p>
           <p className="text-2xs">Building modular, reusable pieces</p>
          </div>
          <div className="bg-theme-accent bg-opacity-10 p-1.5 rounded-lg">
           <p className="text-theme-primary font-semibold text-2xs">
            Strong typing
           </p>
           <p className="text-2xs">Using TypeScript for better quality</p>
          </div>
         </div>
        </div>
       </motion.div>
      )}
     </AnimatePresence>
    </div>

    {/* Decorative element - Always at the bottom */}
    <div className="w-full flex justify-center mt-3 mb-1 flex-shrink-0">
     <div className="w-16 h-0.5 bg-theme-primary opacity-50"></div>
    </div>
   </div>
  </div>
 );
}
