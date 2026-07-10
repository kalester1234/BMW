"use client";

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export default function FadeInSection({ children, className = "", delay = 0, direction = 'up' }: FadeInSectionProps) {
  const getInitialOffset = () => {
    switch(direction) {
      case 'up': return { opacity: 0, y: 50, x: 0 };
      case 'left': return { opacity: 0, y: 0, x: -50 };
      case 'right': return { opacity: 0, y: 0, x: 50 };
      case 'none': return { opacity: 0, y: 0, x: 0 };
    }
  }

  return (
    <motion.div
      className={className}
      initial={getInitialOffset()}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} 
    >
      {children}
    </motion.div>
  );
}
