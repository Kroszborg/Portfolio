'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const FuzzyOverlay = () => {
  const [dynamicNoise, setDynamicNoise] = useState<string>('');

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    
    for (let x = 0; x < canvas.width; x++) {
      for (let y = 0; y < canvas.height; y++) {
        const value = Math.floor(Math.random() * 255);
        ctx.fillStyle = `rgba(${value},${value},${value},0.05)`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
    
    setDynamicNoise(canvas.toDataURL());
  }, []);

  return (
    <>
      <motion.div
        animate={{
          opacity: [0.03, 0.06, 0.03],
          scale: [1, 1.02, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: 'easeInOut',
        }}
        style={{
          backgroundImage: 'url("/noise.webp")',
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          filter: 'blur(30px)',
        }}
        className="pointer-events-none fixed inset-0 z-50 mix-blend-soft-light"
      />
      <motion.div
        animate={{
          opacity: [0.02, 0.04, 0.02],
          rotate: [0, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: 'easeInOut',
        }}
        style={{
          backgroundImage: `url("${dynamicNoise}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
        className="pointer-events-none fixed inset-0 z-40 mix-blend-multiply"
      />
      <div
        className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-br from-transparent via-transparent to-black/10"
      />
    </>
  );
};

