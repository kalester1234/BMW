"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import styles from './PaintShop.module.css';

export default function PaintShop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Opacity maps for colors (Silver -> Yellow -> Green -> Red)
  const yellowOpacity = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6], [0, 1, 1, 0]);
  const greenOpacity = useTransform(smoothProgress, [0.4, 0.5, 0.7, 0.8], [0, 1, 1, 0]);
  const redOpacity = useTransform(smoothProgress, [0.7, 0.8, 1], [0, 1, 1]);

  // Translate Y for text reveal
  const yellowY = useTransform(smoothProgress, [0.1, 0.2, 0.4, 0.5], ["20px", "0px", "0px", "-20px"]);
  const greenY = useTransform(smoothProgress, [0.4, 0.5, 0.7, 0.8], ["20px", "0px", "0px", "-20px"]);
  const redY = useTransform(smoothProgress, [0.7, 0.8], ["20px", "0px"]);

  return (
    <section ref={containerRef} className={styles.container}>
      <div className={styles.stickyWrapper}>
        
        <div className={styles.carWrapper}>
          <img src="/bmw-car.png" alt="BMW M4 Base" className={styles.carBase} />
          
          <motion.div className={`${styles.colorLayer} ${styles.colorYellow}`} style={{ opacity: yellowOpacity }} />
          <motion.div className={`${styles.colorLayer} ${styles.colorGreen}`} style={{ opacity: greenOpacity }} />
          <motion.div className={`${styles.colorLayer} ${styles.colorRed}`} style={{ opacity: redOpacity }} />
        </div>

        <div className={styles.uiOverlay}>
          <span className={styles.caption}>M PAINT SHOP</span>
          
          <div style={{ position: 'relative', height: '60px' }}>
            {/* The default text when no color is active */}
            <motion.h2 
              className={styles.colorName} 
              style={{ 
                opacity: useTransform(smoothProgress, [0, 0.1], [1, 0]), 
                position: 'absolute' 
              }}>
              Titanium Silver
            </motion.h2>
            
            <motion.h2 className={styles.colorName} style={{ opacity: yellowOpacity, y: yellowY, position: 'absolute' }}>Sao Paulo Yellow</motion.h2>
            <motion.h2 className={styles.colorName} style={{ opacity: greenOpacity, y: greenY, position: 'absolute' }}>Isle of Man Green</motion.h2>
            <motion.h2 className={styles.colorName} style={{ opacity: redOpacity, y: redY, position: 'absolute' }}>Toronto Red Metallic</motion.h2>
          </div>
        </div>

      </div>
    </section>
  );
}
