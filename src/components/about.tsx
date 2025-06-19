'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Compass, Terminal } from 'lucide-react';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');
 const contentRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
  const updateLayout = () => {
   // Reset scroll position when component mounts
   if (contentRef.current) {
    contentRef.current.scrollTop = 0;
   }
  };

  updateLayout();
  window.addEventListener('resize', updateLayout);
  return () => window.removeEventListener('resize', updateLayout);
 }, []);

 // Reset scroll when tab changes
 useEffect(() => {
  if (contentRef.current) {
   contentRef.current.scrollTop = 0;
  }
 }, [activeTab]);

 const fadeAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
 };

 return (
  <div className="relative flex items-center justify-center w-full h-screen overflow-hidden pt-16 pb-8">
   <div className="w-full max-w-4xl mx-auto px-4 h-full flex flex-col">
    {/* About Me Section - Fixed at top */}
    <motion.div
     initial={{ opacity: 0, y: 20 }}
     animate={{ opacity: 1, y: 0 }}
     className="py-6 flex-shrink-0"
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

    {/* Tab Navigation - Fixed below About section */}
    <div className="flex justify-between border-b border-theme-accent/20 mb-6 flex-shrink-0 bg-theme-background sticky top-0 z-10">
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

    {/* Scrollable Content Area */}
    <div
     ref={contentRef}
     className="flex-grow overflow-y-auto custom-scrollbar relative"
     style={{
      height: 'calc(100vh - 280px)',
      maskImage:
       'linear-gradient(to bottom, transparent, black 10px, black 90%, transparent)',
      WebkitMaskImage:
       'linear-gradient(to bottom, transparent, black 10px, black 90%, transparent)',
     }}
    >
     <AnimatePresence mode="wait">
      <motion.div key={activeTab} {...fadeAnimation} className="py-4">
       {/* Skills Section */}
       {activeTab === 'skills' && (
        <div className="grid grid-cols-1 gap-4">
         {SKILLS.map((skillCategory, index) => (
          <motion.div
           key={index}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: index * 0.1 }}
           className="bg-theme-accent/10 px-4 py-3 rounded-lg border border-theme-accent/10"
          >
           <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-theme-primary flex items-center gap-2">
             {skillCategory.category}
             <span className="px-1.5 py-0.5 text-xs rounded-full bg-theme-accent/20 text-theme-secondary">
              {skillCategory.items.length}
             </span>
            </h3>
           </div>
           <div className="flex flex-wrap gap-2">
            {skillCategory.items.map((skill, i) => (
             <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="px-2 py-1 bg-theme-accent/5 rounded-md text-theme-primary text-xs hover:bg-theme-accent/20 transition-colors"
             >
              {skill}
             </motion.span>
            ))}
           </div>
          </motion.div>
         ))}
        </div>
       )}

       {/* Journey Section */}
       {activeTab === 'journey' && (
        <div className="px-4">
         <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-theme-primary via-theme-accent/30 to-transparent"></div>

          {[
           {
            year: '2025',
            title: 'WebAlora',
            description: 'Website Developer',
            current: true,
            icon: '🚀',
           },
           {
            year: '2025',
            title: 'StepNex Technologies',
            description: 'Frontend Developer Intern',
            icon: '💻',
           },
           {
            year: '2024',
            title: 'The Waiter Company',
            description: 'Frontend Developer Intern',
            icon: '🍽️',
           },
           {
            year: '2023',
            title: 'Started B.Tech',
            description: 'IT, Manipal University',
            icon: '🎓',
           },
          ].map((item, index) => (
           <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="relative mb-8 last:mb-0"
           >
            {/* Timeline dot */}
            <div
             className="absolute left-6 top-6 w-3 h-3 rounded-full border-2 transform -translate-x-1/2 z-10
                          bg-theme-background border-theme-primary shadow-lg shadow-theme-primary/20"
            ></div>

            {/* Content card */}
            <div className="ml-12">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 + 0.1 }}
              className={`relative p-6 rounded-2xl border group
                         ${
                          item.current
                           ? 'bg-gradient-to-br from-theme-accent/20 to-theme-accent/10 border-theme-primary/30 shadow-lg shadow-theme-primary/10'
                           : 'bg-theme-accent/5 border-theme-accent/20 hover:bg-theme-accent/10 hover:border-theme-accent/30 hover:shadow-md'
                         }
                         ${item.current ? 'ring-1 ring-theme-primary/20' : ''}`}
             >
              {/* Icon */}
              <div
               className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-theme-background border-2 border-theme-accent/30 
                            flex items-center justify-center text-lg shadow-md"
              >
               {item.icon}
              </div>

              {/* Current badge */}
              {item.current && (
               <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-2 -right-2 px-2 py-1 bg-theme-primary text-theme-background text-xs font-medium rounded-full"
               >
                Current
               </motion.div>
              )}

              {/* Year */}
              <div className="flex items-center gap-3 mb-3">
               <span className="text-sm font-bold text-theme-primary bg-theme-accent/20 px-3 py-1 rounded-full">
                {item.year}
               </span>
               {item.current && (
                <span className="text-xs text-theme-secondary bg-theme-accent/10 px-2 py-1 rounded-full">
                 Present
                </span>
               )}
              </div>

              {/* Title */}
              <h3
               className={`text-lg font-bold mb-2 transition-colors
                             ${
                              item.current
                               ? 'text-theme-primary'
                               : 'text-theme-primary group-hover:text-theme-primary'
                             }`}
              >
               {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-theme-secondary leading-relaxed">
               {item.description}
              </p>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-theme-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
             </motion.div>
            </div>
           </motion.div>
          ))}

          {/* End line decoration */}
          <div className="absolute left-6 bottom-0 w-0.5 h-4 bg-gradient-to-b from-theme-accent/30 to-transparent"></div>
         </div>
        </div>
       )}

       {/* Education Section */}
       {activeTab === 'education' && (
        <div className="space-y-6">
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-theme-accent/10 p-6 rounded-xl hover:bg-theme-accent/15 transition-colors"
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
        </div>
       )}

       {/* Values Section */}
       {activeTab === 'values' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <motion.div
           key={index}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: index * 0.1 }}
           className="bg-theme-accent/10 p-4 rounded-xl hover:bg-theme-accent/15 transition-colors"
          >
           <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-theme-accent/20 flex items-center justify-center text-theme-primary">
             {value.icon}
            </div>
            <h3 className="text-base font-semibold text-theme-primary">
             {value.title}
            </h3>
           </div>
           <p className="text-theme-secondary text-sm">{value.description}</p>
          </motion.div>
         ))}
        </div>
       )}

       {/* Code Style Section */}
       {activeTab === 'code' && (
        <div className="space-y-6">
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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
           <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="pl-4 border-l-2 border-theme-accent/20 py-3 bg-theme-accent/5 rounded-r-xl"
           >
            <p className="italic text-theme-secondary text-sm">
             &quot;Simplicity is the ultimate sophistication.&quot;
            </p>
           </motion.div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="bg-theme-accent/5 p-4 rounded-xl hover:bg-theme-accent/10 transition-colors"
            >
             <p className="text-theme-primary font-semibold text-sm mb-2">
              Component-based
             </p>
             <p className="text-theme-secondary text-sm">
              Building modular, reusable pieces
             </p>
            </motion.div>
            <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="bg-theme-accent/5 p-4 rounded-xl hover:bg-theme-accent/10 transition-colors"
            >
             <p className="text-theme-primary font-semibold text-sm mb-2">
              Strong typing
             </p>
             <p className="text-theme-secondary text-sm">
              Using TypeScript for better quality
             </p>
            </motion.div>
           </div>
          </div>
         </motion.div>
        </div>
       )}
      </motion.div>
     </AnimatePresence>
    </div>
   </div>
  </div>
 );
}
