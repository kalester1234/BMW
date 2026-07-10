"use client";

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import styles from './GarageHero.module.css';

export default function GarageHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Toggle specs when scrolled more than 50% through the section
  const [showSpecs, setShowSpecs] = useState(false);
  
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    // If progress is > 0.55 we show specs, otherwise we show radar
    if (latest > 0.55 && !showSpecs) {
      setShowSpecs(true);
    } else if (latest <= 0.55 && showSpecs) {
      setShowSpecs(false);
    }
  });
  
  // As the user scrolls into and past the section:
  // Scale the car up to simulate it driving forward "inside"
  const carScale = useTransform(smoothProgress, [0.2, 0.5, 0.8], [0.8, 1, 1.5]);
  // Fade on the headlights intensely
  const lightOpacity = useTransform(smoothProgress, [0.3, 0.6], [0, 1]);

  return (
    <section ref={containerRef} className={styles.container}>
      
      {/* Sleek Title */}
      <div className={styles.stickyContent}>
        <div className={styles.hudTopLeft}>
          <span className={styles.hudTextSmall}>PERFORMANCE TUNING</span>
          <span className={styles.hudTextLarge}>M4 COMPETITION</span>
        </div>

        {/* Car Display - Always Visible, shifts left when specs are open */}
        <motion.div 
          className={styles.carCenter}
          animate={{ 
            scale: 1, // Let scroll handle scale if possible, wait, Framer motion style vs animate conflict?
            x: showSpecs ? '-70%' : '-50%',
            y: '-40%' 
          }}
          style={{ scale: carScale }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <motion.div 
            className={styles.headlights} 
            style={{ opacity: lightOpacity }}
          />
          <img src="/bmw-car.png" alt="BMW M4" className={styles.carImage} />
        </motion.div>

        <AnimatePresence mode="wait">
          {!showSpecs ? (
            <motion.div 
              key="radarView"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className={styles.radarWrapper}
            >
              {/* Stats Radar (Hexagon) */}
              <div className={styles.radarContainer}>
                <svg viewBox="-120 -120 240 240" className={styles.radarSvg}>
                  {/* Hexagon Grid Background */}
                  {[20, 40, 60, 80, 100].map((r, i) => (
                    <polygon 
                      key={i}
                      className={styles.radarGrid}
                      points={`
                        0,${-r} 
                        ${r * 0.866},${-r * 0.5} 
                        ${r * 0.866},${r * 0.5} 
                        0,${r} 
                        ${-r * 0.866},${r * 0.5} 
                        ${-r * 0.866},${-r * 0.5}
                      `}
                    />
                  ))}
                  {/* Axes */}
                  <line x1="0" y1="-100" x2="0" y2="100" className={styles.radarAxis} />
                  <line x1="-86.6" y1="-50" x2="86.6" y2="50" className={styles.radarAxis} />
                  <line x1="-86.6" y1="50" x2="86.6" y2="-50" className={styles.radarAxis} />
                  
                  {/* Stat Fill (Max 100) */}
                  <motion.polygon 
                    className={styles.radarFill}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    points={`
                      0,-95 
                      ${90 * 0.866},${-90 * 0.5} 
                      ${85 * 0.866},${85 * 0.5} 
                      0,80 
                      ${-70 * 0.866},${70 * 0.5} 
                      ${-85 * 0.866},${-85 * 0.5}
                    `}
                  />

                  {/* Labels */}
                  <text x="0" y="-110" textAnchor="middle" className={styles.radarLabel}>SPEED</text>
                  <text x="105" y="-55" textAnchor="start" className={styles.radarLabel}>ACCEL</text>
                  <text x="105" y="60" textAnchor="start" className={styles.radarLabel}>HANDLING</text>
                  <text x="0" y="115" textAnchor="middle" className={styles.radarLabel}>BRAKING</text>
                  <text x="-105" y="60" textAnchor="end" className={styles.radarLabel}>AERO</text>
                  <text x="-105" y="-55" textAnchor="end" className={styles.radarLabel}>DRIFT</text>
                </svg>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="specsView"
              className={styles.specsPanel}
              initial={{ opacity: 0, x: 50, y: '-50%' }}
              animate={{ opacity: 1, x: 0, y: '-50%' }}
              exit={{ opacity: 0, x: 50, y: '-50%' }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.specsGrid}>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>ENGINE</span>
                  <span className={styles.specValue}>3.0L</span>
                  <p className={styles.specDesc}>BMW M TwinPower Turbo inline 6-cylinder.</p>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>HORSEPOWER</span>
                  <span className={styles.specValue}>503 HP</span>
                  <p className={styles.specDesc}>Maximum output achieved at 6,250 RPM.</p>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>0-60 MPH</span>
                  <span className={styles.specValue}>3.4s</span>
                  <p className={styles.specDesc}>With M xDrive all-wheel drive system.</p>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>TORQUE</span>
                  <span className={styles.specValue}>479 LB-FT</span>
                  <p className={styles.specDesc}>Peak torque maintained across a broad rev range.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </section>
  );
}
