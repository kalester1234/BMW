"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCar } from '@/context/CarContext';
import styles from './DrivingModeSelector.module.css';

const modes = [
  { id: 'Eco', label: 'Eco Pro', desc: 'Maximum efficiency, subdued responses.', color: '#00b050' },
  { id: 'Comfort', label: 'Comfort', desc: 'Perfect balance for daily driving.', color: '#1c69d4' },
  { id: 'Sport', label: 'Sport', desc: 'Sharper throttle, stiffer suspension.', color: '#e32400' },
  { id: 'SportPlus', label: 'Sport+', desc: 'Track-optimized, minimum intervention.', color: '#a50000' }
] as const;

export default function DrivingModeSelector() {
  const { drivingMode, setDrivingMode } = useCar();

  const activeModeDetails = modes.find(m => m.id === drivingMode);

  return (
    <section className={styles.section}>
      {/* Ambient background glow based on current mode */}
      <motion.div 
        className={styles.ambientGlow}
        animate={{ backgroundColor: activeModeDetails?.color }}
        transition={{ duration: 1.5 }}
      />
      
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h2">DRIVING DYNAMICS.</h2>
          <p className="subtitle">Adapt the character of the vehicle at the touch of a button.</p>
        </div>

        <div className={styles.selectorWrapper}>
          
          <div className={styles.buttons}>
            {modes.map((mode) => (
              <button
                key={mode.id}
                className={`${styles.modeBtn} ${drivingMode === mode.id ? styles.active : ''}`}
                onClick={() => setDrivingMode(mode.id)}
              >
                {mode.label}
                {drivingMode === mode.id && (
                  <motion.div 
                    layoutId="activeModeIndicator"
                    className={styles.activeIndicator}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className={styles.visualizer}>
            <AnimatePresence mode="wait">
              <motion.div
                key={drivingMode}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
                className={styles.modeGraphic}
              >
                {/* Abstract graphic representing the mode */}
                <div className={styles.abstractShape} style={{ 
                  borderColor: activeModeDetails?.color,
                  boxShadow: `0 0 40px ${activeModeDetails?.color}40`,
                  transform: drivingMode === 'SportPlus' ? 'scale(1.2) rotate(45deg)' : 
                             drivingMode === 'Sport' ? 'scale(1.1) rotate(22deg)' : 
                             drivingMode === 'Eco' ? 'scale(0.9) rotate(0deg)' : 'scale(1) rotate(0deg)'
                }}>
                  <div className={styles.innerCore} style={{ background: activeModeDetails?.color }} />
                </div>
                
                <div className={styles.modeText}>
                  <h3>{activeModeDetails?.label}</h3>
                  <p>{activeModeDetails?.desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
