"use client";

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import styles from './TelemetryHUD.module.css';

export default function TelemetryHUD() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
  // Rotate from -120 degrees (0 MPH) to 120 degrees (180 MPH)
  const needleRotation = useTransform(smoothProgress, [0, 1], [-120, 120]);
  
  // Value for digital readout
  const [speed, setSpeed] = useState(0);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setSpeed(Math.floor(latest * 180));
  });

  return (
    <div className={styles.telemetryOverlay}>
      <div className={styles.gaugeBackground}>
        
        {/* Ticks (Visual flair) */}
        <div className={styles.ticks} />

        {/* Digital Readout */}
        <span className={styles.speedValue}>{speed}</span>
        <span className={styles.speedLabel}>MPH</span>

        {/* Analog Needle */}
        <div className={styles.needleContainer}>
          <motion.div 
            className={styles.needle} 
            style={{ 
              rotate: needleRotation,
              y: '-100%',
              x: '-50%'
            }} 
          />
          <div className={styles.needleCenter} />
        </div>

      </div>
    </div>
  );
}
