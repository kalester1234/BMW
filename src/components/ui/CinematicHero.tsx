"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

interface CinematicHeroProps {
  bgSrc: string;
  label: string;
  title: string;
  primaryActionLabel: string;
  primaryActionLink: string;
  secondaryActionLabel: string;
  secondaryActionLink: string;
}

export default function CinematicHero({
  bgSrc,
  label,
  title,
  primaryActionLabel,
  primaryActionLink,
  secondaryActionLabel,
  secondaryActionLink
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // As we scroll down, the text fades out and moves up
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
      
      {/* Background Image (Ken Burns effect) */}
      <motion.div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, overflow: 'hidden' }}>
        <motion.img 
          src={bgSrc}
          alt="BMW Hero"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }}
        />
      </motion.div>

      {/* Animated Content */}
      <motion.div 
        style={{ 
          padding: '0 var(--spacing-lg)', 
          maxWidth: '1440px', 
          margin: '0 auto', 
          width: '100%',
          color: 'var(--white)',
          y, 
          opacity 
        }}
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ 
            fontSize: '0.875rem', 
            fontWeight: 700, 
            letterSpacing: '0.1em', 
            textTransform: 'uppercase', 
            marginBottom: 'var(--spacing-md)', 
            display: 'block' 
          }}
        >
          {label}
        </motion.span>
        
        <h1 style={{ 
          fontSize: '4.5rem', 
          fontWeight: 300, 
          lineHeight: 1.1, 
          marginBottom: 'var(--spacing-xl)', 
          maxWidth: '800px',
          overflow: 'hidden'
        }}>
          {title.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + (i * 0.1), type: 'spring', bounce: 0.4 }}
              style={{ display: 'inline-block', marginRight: '0.25em', transformOrigin: 'bottom' }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ display: 'flex', gap: 'var(--spacing-md)' }}
        >
          <Link href={primaryActionLink} style={{ fontSize: '0.875rem', fontWeight: 600, borderBottom: '2px solid var(--white)', paddingBottom: '4px' }}>
            {primaryActionLabel}
          </Link>
          <Link href={secondaryActionLink} style={{ fontSize: '0.875rem', fontWeight: 600, borderBottom: '2px solid var(--white)', paddingBottom: '4px' }}>
            {secondaryActionLabel}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
