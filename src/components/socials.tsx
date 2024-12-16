'use client';

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { LinkedinIcon as LinkedIn, Github, Twitter } from 'lucide-react';
import { ANIMATION_DURATION } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Socials({ className }: { className?: string }) {
    const iconVariants: Variants = {
        hidden: { opacity: 0, scale: 0.3 },
        visible: (i: number) => ({
            opacity: 1,
            scale: 1,
            transition: {
                delay: i * 0.2,
                duration: ANIMATION_DURATION.MEDIUM,
                ease: 'easeOut',
            },
        }),
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            className={cn('flex items-center gap-5 z-10 justify-center', className)}
        >
            <Link
                href="https://www.linkedin.com/in/abhiman-panwar-272aa7228/"
                target="_blank"
                aria-label="Abhiman Panwar's LinkedIn profile (opens in a new tab)"
            >
                <motion.div custom={1} variants={iconVariants}>
                    <LinkedIn
                        className="text-theme-primary hover:scale-125 transition-transform duration-200 delay-0"
                        aria-hidden="true"
                    />
                </motion.div>
            </Link>
            <Link
                href="https://github.com/Kroszborg"
                target="_blank"
                aria-label="Abhiman Panwar's GitHub profile (opens in a new tab)"
            >
                <motion.div custom={2} variants={iconVariants}>
                    <Github
                        className="text-theme-primary hover:scale-125 transition-transform duration-200 delay-0"
                        aria-hidden="true"
                    />
                </motion.div>
            </Link>
            <Link
                href="https://x.com/abhimanpanwar"
                target="_blank"
                aria-label="Abhiman Panwar's Twitter profile (opens in a new tab)"
            >
                <motion.div custom={2} variants={iconVariants}>
                    <Twitter
                        className="text-theme-primary hover:scale-125 transition-transform duration-200 delay-0"
                        aria-hidden="true"
                    />
                </motion.div>
            </Link>
            <Link
                className="text-theme-primary font-black hover:scale-125 duration-300 transition-transform delay-0"
                href="/abhiman-resume.pdf"
                download
                target="_blank"
                aria-label="Download Abhiman Panwar's Resume"
            >
                <motion.div custom={3} variants={iconVariants}>
                    <span>Resume</span>
                </motion.div>
            </Link>
            <Link
                className="text-theme-primary font-black hover:scale-125 duration-300 transition-transform delay-0"
                href="https://medium.com/@kroszborg"
                target='_blank'
                aria-label={`Abhiman Panwar's Blogs (opens in the new tab)`}
            >
                <motion.div custom={0} variants={iconVariants}>
                     <span>Blog</span>
                </motion.div>
            </Link>
        </motion.div>
    );
}

