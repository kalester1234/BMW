"use client";

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence, useSpring } from 'framer-motion';
import styles from './SplitHero.module.css';

export default function SplitHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(1);
  
  // Track scroll progress within this tall container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a spring physics smoothing to the scroll. This completely eliminates 
  // jagged stuttering if the user scrolls with a clicky mouse wheel.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Animation Stages with continuous motion (never stopping completely):
  // 0.00 -> 0.35: Drives in fast from left
  // 0.35 -> 0.65: Slows down to a crawl behind the left panel
  // 0.65 -> 1.00: Accelerates off to the right
  const carX = useTransform(smoothProgress, [0, 0.35, 0.65, 1], ["-60vw", "-15vw", "-5vw", "80vw"]);
  
  // The car scales down slightly as it reaches center to simulate depth
  const carScale = useTransform(smoothProgress, [0, 0.5, 1], [1.1, 0.9, 1.1]);

  // Use state to swap content stages robustly without overlapping
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.40 && stage !== 1) {
      setStage(1);
    } else if (latest >= 0.40 && stage !== 2) {
      setStage(2);
    }
  });

  return (
    <section ref={containerRef} className={styles.heroContainer}>
      
      {/* Sticky wrapper to hold the layout while we scroll the container */}
      <div className={styles.stickyWrapper}>
        
        {/* Studio Background */}
        <div className={styles.studioLighting}></div>
        <div className={styles.floorShadow}></div>

        {/* The Animated Car */}
        <motion.div 
          className={styles.carLayer}
          style={{ x: carX, y: '-50%', scale: carScale }}
        >
          <motion.img 
            src="/bmw-car.png" 
            alt="BMW M4" 
            style={{ 
              width: '100%', 
              height: 'auto', 
              filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.3))'
            }}
          />
        </motion.div>

        {/* Stage 1: Left Glass Panel */}
        <AnimatePresence>
          {stage === 1 && (
            <motion.div 
              key="stage1"
              className={styles.leftPanel}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className={styles.brandName}>2024 BMW M4</h1>
              <div className={styles.priceInfo}>Starting MSRP $79,100</div>
              
              <p className={styles.description}>
                With the M4's twin-turbocharged powerplant, impressive handling and racing-inspired interior, get ready to experience pure driving pleasure at every turn.
              </p>

              <ul className={styles.featuresList}>
                <li>3.0L 6-CYL. TwinPower Turbo Engine</li>
                <li>8-Speed M STEPTRONIC AT</li>
                <li>Rear-Wheel Drive</li>
                <li>Adaptive M Suspension</li>
              </ul>

              <div className={styles.actions}>
                <button className={styles.btnOutline}>Learn More</button>
                <button className={styles.btnSolid}>Build Yours</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stage 2: Right Panel */}
        <AnimatePresence>
          {stage === 2 && (
            <motion.div 
              key="stage2"
              className={styles.rightPanel}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className={styles.brandName} style={{ fontSize: '2.5rem' }}>UNYIELDING POWER.</h2>
              <p className={styles.description} style={{ marginBottom: 'var(--spacing-2xl)' }}>
                Engineered on the track. The incredible power delivery and near perfect 50:50 weight distribution provide unmatched agility.
              </p>

              <div className={styles.statsGrid}>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>503</span>
                  <span className={styles.statLabel}>Maximum HP</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>3.4s</span>
                  <span className={styles.statLabel}>0-60 MPH</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statValue}>479</span>
                  <span className={styles.statLabel}>LB-FT Torque</span>
                </div>
              </div>
              
              <button className={styles.btnSolid} style={{ marginTop: 'var(--spacing-2xl)', alignSelf: 'flex-start' }}>Explore Performance</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
