"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import TelemetryHUD from './TelemetryHUD';
import styles from './PaintBooth.module.css';

export default function PaintBooth() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Drive Away Animation:
  // Scale down from 1 to 0.15
  const carScale = useTransform(smoothProgress, [0, 1], [1, 0.15]);
  
  // Move car up towards the horizon
  const carY = useTransform(smoothProgress, [0, 1], ['0%', '-50%']);
  
  // Exhaust flames grow and fade in as we "accelerate"
  const exhaustOpacity = useTransform(smoothProgress, [0, 0.2, 1], [0, 1, 1]);
  const exhaustScale = useTransform(smoothProgress, [0, 1], [0.5, 2]);

  // Grid fades in and moves to simulate road
  const gridOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1]);
  const gridY = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  // Camera Shake (random x/y values as speed increases)
  // At progress 0, no shake. At progress 1, strong shake.
  const shakeOffset = useTransform(smoothProgress, [0, 1], [0, 5]);

  return (
    <section ref={containerRef} className={styles.container}>
      
      <div className={styles.carStage}>
        {/* Warp Grid Floor */}
        <motion.div 
          className={styles.gridFloor}
          style={{ 
            opacity: gridOpacity,
            backgroundPosition: useTransform(smoothProgress, [0, 1], ['0px 0px', '0px 2000px'])
          }}
        />

        {/* Car Display Area */}
        <motion.div 
          className={styles.carWrapper}
          style={{ 
            scale: carScale,
            y: carY,
            x: shakeOffset // Simple horizontal vibration could be added via keyframes, but let's stick to transforms
          }}
        >
          {/* Exhaust Flames */}
          <motion.div 
            className={styles.exhaustLeft} 
            style={{ opacity: exhaustOpacity, scale: exhaustScale }}
          />
          <motion.div 
            className={styles.exhaustRight} 
            style={{ opacity: exhaustOpacity, scale: exhaustScale }}
          />

          <img src="/bmw-back.png" alt="BMW M4 Rear" className={styles.carBase} />
        </motion.div>
        
        {/* Local Speedometer synchronized with THIS section's scroll */}
        <TelemetryHUD progress={smoothProgress} />
      </div>

    </section>
  );
}
