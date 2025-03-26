'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Compass, Terminal } from 'lucide-react';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');
 const [viewportHeight, setViewportHeight] = useState(0);
 const [, setIsMobile] = useState(false);

 useEffect(() => {
  const updateLayout = () => {
   const mobile = window.innerWidth < 768;
   setIsMobile(mobile);
   setViewportHeight(window.innerHeight);
  };

  updateLayout();
  window.addEventListener('resize', updateLayout);
  return () => window.removeEventListener('resize', updateLayout);
 }, []);

 const fadeAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
 };

 return (
  <div className="relative flex items-center justify-center min-h-screen w-full pt-16 pb-8">
   <div className="w-full max-w-4xl mx-auto px-4">
    {/* About Me Section */}
    <motion.div
     initial={{ opacity: 0, y: 20 }}
     animate={{ opacity: 1, y: 0 }}
     className="mb-6"
    >
     <h2 className="text-xl md:text-2xl font-bold text-theme-primary mb-3">
      About Me
     </h2>
     <p className="text-sm md:text-base text-theme-secondary leading-relaxed">
      I&apos;m{' '}
      <span className="text-theme-primary font-semibold">Abhiman Panwar</span>,
      a passionate frontend developer specializing in creating intuitive,
      performant web experiences with React, Next.js, and TypeScript.
     </p>
    </motion.div>

    {/* Tab Navigation */}
    <div className="flex justify-between border-b border-theme-accent/20 mb-6 overflow-x-auto no-scrollbar">
     {[
      { id: 'skills', label: 'Skills', icon: <Terminal className="h-4 w-4" /> },
      {
       id: 'journey',
       label: 'Journey',
       icon: <Compass className="h-4 w-4" />,
      },
      {
       id: 'education',
       label: 'Education',
       icon: <Book className="h-4 w-4" />,
      },
      { id: 'values', label: 'Values', icon: <Heart className="h-4 w-4" /> },
      { id: 'code', label: 'Code', icon: <Code className="h-4 w-4" /> },
     ].map((tab) => (
      <button
       key={tab.id}
       onClick={() => setActiveTab(tab.id)}
       className={`flex items-center gap-2 px-4 py-2.5 relative transition-all duration-200
                ${
                 activeTab === tab.id
                  ? 'text-theme-primary font-medium'
                  : 'text-theme-secondary hover:text-theme-primary'
                }`}
      >
       {tab.icon}
       <span className="text-sm whitespace-nowrap">{tab.label}</span>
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

    {/* Content Area */}
    <div
     className="overflow-y-auto custom-scrollbar"
     style={{
      maxHeight: `calc(${viewportHeight}px - 280px)`,
     }}
    >
     <AnimatePresence mode="wait">
      {/* Skills Section */}
      {activeTab === 'skills' && (
       <motion.div
        key="skills"
        {...fadeAnimation}
        className="grid grid-cols-1 gap-3" // Changed gap and made single column
       >
        {SKILLS.map((skillCategory, index) => (
         <div
          key={index}
          className="bg-theme-accent/10 px-4 py-3 rounded-lg border border-theme-accent/10" // Reduced padding
         >
          <div className="flex items-center justify-between mb-2">
           <h3 className="text-sm font-medium text-theme-primary flex items-center gap-2">
            {skillCategory.category}
            <span className="px-1.5 py-0.5 text-xs rounded-full bg-theme-accent/20 text-theme-secondary">
             {skillCategory.items.length}
            </span>
           </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
           {' '}
           {/* Reduced gap */}
           {skillCategory.items.map((skill, i) => (
            <span
             key={i}
             className="px-2 py-0.5 bg-theme-accent/5 rounded-md text-theme-primary text-xs"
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
        className="px-2" // Added padding for better alignment
       >
        <div className="relative border-l border-theme-accent/20">
         {[
          {
           year: '2025',
           title: 'WebAlora',
           description: 'Website Developer',
           current: true,
          },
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
          <div key={index} className="ml-4 mb-4 last:mb-0 relative">
           <div
            className={`absolute -left-[21px] top-[10px] w-3 h-3 rounded-full border-2 
              ${
               item.current
                ? 'bg-theme-primary border-theme-accent/20'
                : 'bg-theme-accent/10 border-theme-primary'
              }`}
           />
           <div
            className={`relative pl-4 py-2 rounded-lg 
              ${item.current ? 'bg-theme-accent/10' : ''}`}
           >
            <span className="text-xs font-medium text-theme-secondary">
             {item.year}
            </span>
            <h3 className="text-base font-semibold text-theme-primary mt-0.5">
             {item.title}
            </h3>
            <p className="text-sm text-theme-secondary mt-0.5">
             {item.description}
            </p>
           </div>
           {index !== 3 && (
            <div
             className="absolute w-px h-full left-[-5px] top-[24px] 
                bg-gradient-to-b from-theme-accent/20 to-transparent"
            />
           )}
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
        className="bg-theme-accent/10 p-6 rounded-xl"
       >
        <div className="flex items-start gap-4">
         <div className="w-12 h-12 rounded-xl bg-theme-accent/20 flex items-center justify-center flex-shrink-0">
          <Book className="h-6 w-6 text-theme-primary" />
         </div>
         <div>
          <h3 className="text-xl font-bold text-theme-primary">
           B.Tech in Information Technology
          </h3>
          <p className="text-theme-secondary text-sm mt-1">
           Manipal University Jaipur, 2023-2027
          </p>
          <div className="mt-4 space-y-2">
           <p className="text-theme-secondary text-sm">
            • Focusing on web technologies and software engineering
           </p>
           <p className="text-theme-secondary text-sm">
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
        className="grid grid-cols-2 gap-4 pb-4"
       >
        {[
         {
          title: 'Clean Code',
          description: 'Writing maintainable, readable code',
          icon: <Code className="h-5 w-5" />,
         },
         {
          title: 'User-Centered',
          description: 'Interfaces that prioritize user needs',
          icon: <Heart className="h-5 w-5" />,
         },
         {
          title: 'Learning',
          description: 'Always exploring new technologies',
          icon: <Book className="h-5 w-5" />,
         },
         {
          title: 'Detail Focus',
          description: 'Ensuring every pixel is perfect',
          icon: <Terminal className="h-5 w-5" />,
         },
        ].map((value, index) => (
         <div key={index} className="bg-theme-accent/10 p-4 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
           <div className="w-8 h-8 rounded-lg bg-theme-accent/20 flex items-center justify-center text-theme-primary">
            {value.icon}
           </div>
           <h3 className="text-base font-semibold text-theme-primary">
            {value.title}
           </h3>
          </div>
          <p className="text-theme-secondary text-sm">{value.description}</p>
         </div>
        ))}
       </motion.div>
      )}

      {/* Code Style Section */}
      {activeTab === 'code' && (
       <motion.div
        key="code"
        {...fadeAnimation}
        className="bg-theme-accent/10 p-6 rounded-xl"
       >
        <h3 className="text-xl font-semibold text-theme-primary mb-4">
         My Coding Philosophy
        </h3>
        <div className="space-y-4">
         <p className="text-theme-secondary text-sm">
          I believe that code should be not just functional but beautiful. My
          approach is guided by these principles:
         </p>
         <div className="pl-4 border-l-2 border-theme-accent/20 py-3 bg-theme-accent/5 rounded-r-xl">
          <p className="italic text-theme-secondary text-sm">
           &quot;Simplicity is the ultimate sophistication.&quot;
          </p>
         </div>
         <div className="grid grid-cols-2 gap-4">
          <div className="bg-theme-accent/5 p-4 rounded-xl">
           <p className="text-theme-primary font-semibold text-sm mb-2">
            Component-based
           </p>
           <p className="text-theme-secondary text-sm">
            Building modular, reusable pieces
           </p>
          </div>
          <div className="bg-theme-accent/5 p-4 rounded-xl">
           <p className="text-theme-primary font-semibold text-sm mb-2">
            Strong typing
           </p>
           <p className="text-theme-secondary text-sm">
            Using TypeScript for better quality
           </p>
          </div>
         </div>
        </div>
       </motion.div>
      )}
     </AnimatePresence>
    </div>
   </div>
  </div>
 );
}
