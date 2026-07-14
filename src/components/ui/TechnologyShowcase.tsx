"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Hand, Eye, ParkingCircle, Wifi, Navigation } from 'lucide-react';
import styles from './TechnologyShowcase.module.css';

const techFeatures = [
  { id: 'acc', title: 'Adaptive Cruise Control', icon: Shield, desc: 'Maintains your chosen speed and distance from the vehicle ahead. In stop-and-go traffic, the system can brake to a standstill and automatically resume.', image: '/tech/tech_acc_1784011658022.png' },
  { id: 'gesture', title: 'Gesture Control', icon: Hand, desc: 'Control various iDrive functions with simple hand gestures. Answer calls, adjust volume, or navigate without touching a screen or button.', image: '/tech/tech_gesture_1784011668248.png' },
  { id: 'hud', title: 'Head-Up Display', icon: Eye, desc: 'Projects vital driving information—speed, navigation directions, and speed limits—directly onto the windshield in full color.', image: '/tech/tech_hud_1784011679083.png' },
  { id: 'parking', title: 'Parking Assistant', icon: ParkingCircle, desc: 'Takes over steering, acceleration, and braking to perfectly maneuver into parallel or perpendicular parking spaces.', image: '/tech/tech_parking_1784011691473.png' },
  { id: 'connected', title: 'ConnectedDrive', icon: Wifi, desc: 'Seamlessly connects your smartphone and vehicle. Access remote services, live traffic, and over-the-air updates.', image: '/tech/tech_connected_1784011702415.png' },
  { id: 'assist', title: 'Driving Assistant Pro', icon: Navigation, desc: 'A comprehensive suite of advanced driver assistance systems including lane keeping, lane change assistant, and evasion aid.', image: '/tech/tech_assist_1784011713057.png' }
];

export default function TechnologyShowcase() {
  const [activeId, setActiveId] = useState<string | null>(techFeatures[0].id);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h2">INTELLIGENT INNOVATION.</h2>
          <p className="subtitle">Technology that anticipates your needs.</p>
        </div>

        <div className={styles.layout}>
          
          <div className={styles.accordionList}>
            {techFeatures.map((tech) => (
              <div 
                key={tech.id} 
                className={`${styles.accordionItem} ${activeId === tech.id ? styles.active : ''}`}
              >
                <button 
                  className={styles.accordionHeader} 
                  onClick={() => setActiveId(activeId === tech.id ? null : tech.id)}
                >
                  <tech.icon className={styles.icon} size={24} />
                  <span>{tech.title}</span>
                  <div className={styles.indicator} />
                </button>
                
                <AnimatePresence>
                  {activeId === tech.id && (
                    <motion.div 
                      className={styles.accordionContent}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p>{tech.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className={styles.illustrationArea}>
            <AnimatePresence mode="wait">
              {techFeatures.map((tech) => activeId === tech.id && (
                <motion.div 
                  key={tech.id}
                  className={styles.illustrationCard}
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={styles.imageContainer}>
                    <img src={tech.image} alt={tech.title} className={styles.techImage} />
                    <div className={styles.imageOverlay}>
                      <tech.icon size={48} strokeWidth={1.5} color="var(--bmw-blue)" className={styles.overlayIcon} />
                      <div className={styles.pulseRings}>
                        <div className={styles.ring} style={{ animationDelay: '0s' }} />
                        <div className={styles.ring} style={{ animationDelay: '1s' }} />
                        <div className={styles.ring} style={{ animationDelay: '2s' }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
