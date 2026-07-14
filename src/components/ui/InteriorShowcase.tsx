"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './InteriorShowcase.module.css';

const features = [
  {
    id: 'dashboard',
    title: 'Curved Display',
    subtitle: '14.9" Control Display & 12.3" Information Display',
    desc: 'The single continuous glass surface brings all driving information directly into your line of sight with stunning clarity.',
    gradient: 'linear-gradient(135deg, #111 0%, #222 100%)',
    image: '/interior/interior_dashboard_1784012082886.png'
  },
  {
    id: 'seats',
    title: 'M Carbon Bucket Seats',
    subtitle: 'Track-ready support with premium comfort',
    desc: 'Lightweight construction featuring exposed carbon fiber, optimized for maximum lateral support during high-speed cornering.',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
    image: '/interior/interior_seats_1784012094608.png'
  },
  {
    id: 'audio',
    title: 'Harman Kardon',
    subtitle: 'Surround Sound System',
    desc: '16 speakers and 464 watts of pure acoustic perfection, tailored specifically to the acoustic signature of the cabin.',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)',
    image: '/interior/interior_audio_1784012105302.png'
  }
];

function FeatureSection({ feature, index }: { feature: typeof features[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className={styles.featureSection} style={{ background: feature.gradient }}>
      <motion.div className={styles.parallaxBg} style={{ y }}>
        <div className={styles.imageWrapper}>
          <img src={feature.image} alt={feature.title} className={styles.interiorImage} />
        </div>
      </motion.div>
      
      <div className={styles.content}>
        <motion.div style={{ opacity }} className={styles.textContent}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className={styles.index}>0{index + 1}</span>
            <h2 className="h1">{feature.title}</h2>
            <h3 className="h3">{feature.subtitle}</h3>
            <p className={styles.description}>{feature.desc}</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default function InteriorShowcase() {
  return (
    <section className={styles.container}>
      {features.map((feature, i) => (
        <FeatureSection key={feature.id} feature={feature} index={i} />
      ))}
    </section>
  );
}
