"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ParallaxImage({ src, alt, className = "" }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Move image down slightly as user scrolls past
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  // Optional: subtle scale effect
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'absolute', top: 0, left: 0 }}>
      <motion.img 
        src={src} 
        alt={alt} 
        className={className}
        style={{ y, scale, width: '100%', height: '120%', objectFit: 'cover', top: '-10%', position: 'absolute' }}
      />
    </div>
  );
}
