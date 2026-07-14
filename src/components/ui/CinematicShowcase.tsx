"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './CinematicShowcase.module.css';

const showcaseItems = [
  { id: 1, title: 'PURE ADRENALINE', desc: 'Every line serves a purpose.', image: '/bmw-car.png' },
  { id: 2, title: 'ENGINEERED EMOTION', desc: 'Performance you can feel.', image: '/bmw-back.png' },
  { id: 3, title: 'THE ULTIMATE', desc: 'Driving Machine.', image: '/bmw-car.png' }
];

function CinematicSection({ item, index }: { item: typeof showcaseItems[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Scale the image slightly as it scrolls
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  // Fade in the text
  const opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [50, 0, -50]);

  return (
    <div ref={ref} className={styles.section}>
      <div className={styles.stickyContainer}>
        <motion.div className={styles.imageWrapper} style={{ scale }}>
          <img src={item.image} alt={item.title} className={styles.image} />
          <div className={styles.overlay} />
        </motion.div>
        
        <motion.div className={styles.textContent} style={{ opacity, y }}>
          <h2 className={styles.title}>{item.title}</h2>
          <p className={styles.desc}>{item.desc}</p>
        </motion.div>
      </div>
    </div>
  );
}

export default function CinematicShowcase() {
  return (
    <div className={styles.wrapper}>
      {showcaseItems.map((item, index) => (
        <CinematicSection key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
