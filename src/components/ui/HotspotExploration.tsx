"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import styles from './HotspotExploration.module.css';

interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
}

const hotspots: Hotspot[] = [
  {
    id: 'engine',
    x: 25,
    y: 55,
    title: 'TwinPower Turbo Engine',
    description: '3.0-liter BMW M TwinPower Turbo inline 6-cylinder engine delivers breathtaking performance and instant power delivery.'
  },
  {
    id: 'wheel',
    x: 75,
    y: 70,
    title: 'M Forged Wheels',
    description: 'Lightweight forged alloy wheels designed to reduce unsprung mass and improve handling precision.'
  },
  {
    id: 'aerodynamics',
    x: 10,
    y: 45,
    title: 'Advanced Aerodynamics',
    description: 'Optimized airflow design with functional cooling vents and downforce-generating splitters.'
  }
];

export default function HotspotExploration() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h2">PRECISION ENGINEERING.</h2>
          <p className="subtitle">Discover the innovations that make it the ultimate driving machine.</p>
        </div>

        <div className={styles.interactiveArea}>
          <motion.div 
            className={styles.carContainer}
            animate={activeHotspot ? { scale: 1.1, x: 50 - activeHotspot.x + '%', y: 50 - activeHotspot.y + '%' } : { scale: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/bmw-car.png" alt="BMW M4 Profile" className={styles.carImage} />

            {hotspots.map((spot) => (
              <div 
                key={spot.id}
                className={`${styles.hotspot} ${activeHotspot?.id === spot.id ? styles.active : ''}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <button 
                  className={styles.hotspotBtn}
                  onClick={() => setActiveHotspot(activeHotspot?.id === spot.id ? null : spot)}
                >
                  <div className={styles.pulse} />
                  {activeHotspot?.id === spot.id ? <X size={16} /> : <Info size={16} />}
                </button>
              </div>
            ))}
          </motion.div>

          {/* Glassmorphism Details Panel */}
          <AnimatePresence>
            {activeHotspot && (
              <motion.div 
                className={styles.detailsPanel}
                initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <h3>{activeHotspot.title}</h3>
                <div className={styles.accentLine} />
                <p>{activeHotspot.description}</p>
                <button className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }}>
                  Learn More
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
