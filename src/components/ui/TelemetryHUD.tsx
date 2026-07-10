"use client";

import React, { useState } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue, useMotionValueEvent } from 'framer-motion';
import styles from './TelemetryHUD.module.css';

interface TelemetryHUDProps {
  progress?: MotionValue<number>;
}

export default function TelemetryHUD({ progress }: TelemetryHUDProps) {
  // If no progress prop is provided, fallback to global page scroll
  const { scrollYProgress: globalScroll } = useScroll();
  const sourceProgress = progress || globalScroll;

  // Smooth the scroll input
  const smoothProgress = useSpring(sourceProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Rotate from -120 degrees (0 MPH) to 120 degrees (180 MPH)
  const needleRotation = useTransform(smoothProgress, [0, 1], [-120, 120]);
  const speedVal = useTransform(smoothProgress, [0, 1], [0, 180]);
  
  // Value for digital readout
  const [speed, setSpeed] = useState(0);

  useMotionValueEvent(speedVal, "change", (latest) => {
    setSpeed(Math.round(latest));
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
