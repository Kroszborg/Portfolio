'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/lib/constants';
import { Code, Book, Heart, Compass, Terminal } from 'lucide-react';

export default function About() {
 const [activeTab, setActiveTab] = useState('skills');

 // Simple fade animation
 const fadeAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
 };
 
 return (
  <div className="flex flex-col w-full h-full px-4 py-4 sm:px-6 sm:py-6">
   <div className="w-full max-w-6xl mx-auto">
    {/* About Me Section - Always visible */}
    <div className="mb-6">

     <div className="text-white space-y-2 text-sm sm:text-base">
      <p>
       I&apos;m{' '}
       <span className="text-theme-primary font-semibold">Abhiman Panwar</span>,
       a passionate frontend developer specializing in creating intuitive,
       performant web experiences. I focus on building modern web applications
       using React, Next.js, and TypeScript.
      </p>

      <p>
       Currently working as a Website Developer at{' '}
       <span className="text-theme-primary">WebAlora</span>, I develop and
       maintain websites ensuring seamless, high-performance user experiences. I
       combine technical excellence with creative problem-solving to deliver
       solutions that are both functional and aesthetically appealing.
      </p>
     </div>
    </div>

    {/* Tab Navigation - Simplified */}
    <div className="border-b border-theme-accent border-opacity-30 mb-4 overflow-x-auto">
     <div className="flex">
      {[
       {
        id: 'skills',
        label: 'Skills',
        icon: <Terminal className="h-4 w-4" />,
       },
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
       { id: 'code', label: 'Code Style', icon: <Code className="h-4 w-4" /> },
      ].map((tab) => (
       <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm whitespace-nowrap transition-all duration-200 relative ${
         activeTab === tab.id
          ? 'text-theme-primary font-medium'
          : 'text-theme-secondary hover:text-theme-primary'
        }`}
       >
        {tab.icon}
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

    {/* Tab Content */}
    <div className="mb-8">
     <AnimatePresence mode="wait">
      {/* Skills Section */}
      {activeTab === 'skills' && (
       <motion.div
        key="skills"
        {...fadeAnimation}
        transition={{ duration: 0.3 }}
        className="space-y-3"
       >
        {SKILLS.map((skillCategory, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-3 rounded-lg border border-theme-accent border-opacity-20"
         >
          <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-2 flex items-center">
           {skillCategory.category}
           <span className="ml-2 text-xs bg-theme-accent bg-opacity-30 text-theme-secondary px-2 py-0.5 rounded-full">
            {skillCategory.items.length}
           </span>
          </h3>
          <div className="flex flex-wrap gap-1.5">
           {skillCategory.items.map((skill, i) => (
            <span
             key={i}
             className="bg-theme-background px-2 py-1 rounded-full text-theme-primary text-xs"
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
        className="space-y-2"
       >
        <div className="relative border-l-2 border-theme-accent pl-4 py-2 ml-1">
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
           description: 'Information Technology, Manipal University',
          },
         ].map((item, index) => (
          <div key={index} className="mb-4 relative">
           <div className="absolute -left-[17px] mt-1 h-3 w-3 rounded-full bg-theme-primary border-2 border-theme-accent"></div>
           <div className="flex flex-col">
            <div className="text-xs font-medium text-theme-secondary">
             {item.year}
            </div>
            <div className="text-sm sm:text-base font-bold text-theme-primary">
             {item.title}
            </div>
            <div className="text-white text-xs sm:text-sm">
             {item.description}
            </div>
           </div>
          </div>
         ))}
        </div>

        <div className="mt-4">
         <h3 className="text-base sm:text-lg font-bold text-theme-primary mb-2">
          Certifications
         </h3>
         <div className="space-y-2">
          <div className="bg-theme-accent bg-opacity-20 p-3 rounded-lg">
           <p className="text-sm sm:text-base font-semibold text-theme-primary">
            Machine Learning Specialization
           </p>
           <p className="text-theme-secondary text-xs">
            DeepLearning.AI & Stanford Online, Nov 2024
           </p>
          </div>
          <div className="bg-theme-accent bg-opacity-20 p-3 rounded-lg">
           <p className="text-sm sm:text-base font-semibold text-theme-primary">
            Google Cybersecurity Certificate
           </p>
           <p className="text-theme-secondary text-xs">Google, Nov 2024</p>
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
        className="bg-theme-accent bg-opacity-20 p-4 rounded-lg"
       >
        <div className="flex items-start gap-4">
         <div className="w-12 h-12 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center flex-shrink-0">
          <Book className="h-6 w-6 text-theme-primary" />
         </div>
         <div>
          <h3 className="text-lg sm:text-xl font-bold text-theme-primary">
           B.Tech in Information Technology
          </h3>
          <p className="text-theme-secondary text-sm">
           Manipal University Jaipur, 2023-2027
          </p>
          <div className="mt-3 space-y-2">
           <p className="text-white text-xs sm:text-sm">
            • Focusing on web technologies, algorithms, and software engineering
            principles
           </p>
           <p className="text-white text-xs sm:text-sm">
            • Coursework: Data Structures, Database Systems, Web Development,
            UI/UX Design
           </p>
           <p className="text-white text-xs sm:text-sm">
            • Participating in development clubs and hackathons to apply
            classroom knowledge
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
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
       >
        {[
         {
          title: 'Clean Code',
          description:
           'Writing maintainable, readable code that follows best practices',
          icon: <Code className="h-5 w-5" />,
         },
         {
          title: 'User-Centered Design',
          description:
           'Creating interfaces that prioritize user needs and experiences',
          icon: <Heart className="h-5 w-5" />,
         },
         {
          title: 'Continuous Learning',
          description:
           'Always exploring new technologies and improving my skills',
          icon: <Book className="h-5 w-5" />,
         },
         {
          title: 'Attention to Detail',
          description: 'Ensuring every pixel and interaction is perfect',
          icon: <Terminal className="h-5 w-5" />,
         },
        ].map((value, index) => (
         <div
          key={index}
          className="bg-theme-accent bg-opacity-20 p-3 rounded-lg border border-theme-accent border-opacity-10"
         >
          <div className="flex items-center gap-3 mb-2">
           <div className="w-8 h-8 rounded-lg bg-theme-accent bg-opacity-30 flex items-center justify-center text-theme-primary">
            {value.icon}
           </div>
           <h3 className="text-sm sm:text-base font-semibold text-theme-primary">
            {value.title}
           </h3>
          </div>
          <p className="text-white text-xs sm:text-sm">{value.description}</p>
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
        className="bg-theme-accent bg-opacity-20 p-3 sm:p-4 rounded-lg"
       >
        <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-2">
         My Coding Philosophy
        </h3>
        <div className="space-y-3 text-white text-xs sm:text-sm">
         <p>
          I believe that code should be not just functional but beautiful. My
          approach to development is guided by these principles:
         </p>

         <div className="pl-3 border-l-2 border-theme-accent py-2 bg-theme-accent bg-opacity-10 rounded-r-lg">
          <p className="italic text-theme-secondary">
           &quot;Simplicity is the ultimate sophistication.&quot;
          </p>
          <p className="text-xs mt-1 text-theme-secondary">
           I strive for clean, elegant solutions rather than complex ones.
          </p>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
          <div className="bg-theme-accent bg-opacity-10 p-2 rounded-lg">
           <p className="text-theme-primary font-semibold">
            Component-based architecture
           </p>
           <p className="text-xs">
            Building modular, reusable pieces that work together seamlessly
           </p>
          </div>
          <div className="bg-theme-accent bg-opacity-10 p-2 rounded-lg">
           <p className="text-theme-primary font-semibold">Strong typing</p>
           <p className="text-xs">
            Using TypeScript to catch errors early and improve code quality
           </p>
          </div>
          <div className="bg-theme-accent bg-opacity-10 p-2 rounded-lg">
           <p className="text-theme-primary font-semibold">Performance-first</p>
           <p className="text-xs">
            Optimizing for speed and efficiency from the ground up
           </p>
          </div>
          <div className="bg-theme-accent bg-opacity-10 p-2 rounded-lg">
           <p className="text-theme-primary font-semibold">Accessibility</p>
           <p className="text-xs">
            Ensuring all users can interact with my interfaces
           </p>
          </div>
         </div>
        </div>
       </motion.div>
      )}
     </AnimatePresence>
    </div>

    {/* Decorative element */}
    <div className="w-full flex justify-center">
     <div className="w-24 h-0.5 bg-theme-primary opacity-50"></div>
    </div>
   </div>
  </div>
 );
}
