"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCar } from '@/context/CarContext';
import styles from './VehicleConfigurator.module.css';
import { Check } from 'lucide-react';

const paintColors = [
  { id: 'alpine-white', name: 'Alpine White', hex: '#FFFFFF', img: '/cars/alpine-white.png' },
  { id: 'black-sapphire', name: 'Black Sapphire', hex: '#111111', img: '/cars/black-sapphire.png' },
  { id: 'brooklyn-grey', name: 'Brooklyn Grey', hex: '#8a8d8f', img: '/cars/brooklyn-grey.png' },
  { id: 'tanzanite-blue', name: 'Tanzanite Blue', hex: '#1c305c', img: '/cars/tanzanite-blue.png' },
  { id: 'fire-red', name: 'Fire Red', hex: '#991414', img: '/cars/fire-red.png' },
];

const wheelStyles = [
  { id: 'style-1', name: '826M Bicolor', img: '/bmw-back.png', type: 'Forged' },
  { id: 'style-2', name: '825M Orbit Grey', img: '/bmw-back.png', type: 'Alloy' },
  { id: 'style-3', name: '1000M Gold Bronze', img: '/bmw-back.png', type: 'M Performance' },
];

export default function VehicleConfigurator() {
  const { accentColor, setAccentColor, wheelStyle, setWheelStyle } = useCar();
  const [activeTab, setActiveTab] = useState<'paint' | 'wheels'>('paint');
  const [currentPaint, setCurrentPaint] = useState(paintColors[3]); // Default blue

  const handleColorChange = (color: typeof paintColors[0]) => {
    setCurrentPaint(color);
    setAccentColor(color.hex === '#FFFFFF' || color.hex === '#111111' ? '#1c69d4' : color.hex);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* Visualizer Area */}
        <div className={styles.visualizer}>
          <div className={styles.studioLighting} />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPaint.id}-${wheelStyle}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={styles.carWrapper}
            >
              {/* Applying CSS filter to simulate color change for demo purposes */}
              <img 
                src={currentPaint.img} 
                alt={`BMW M4 in ${currentPaint.name}`} 
                className={styles.carImage} 
              />
              {/* Wheel overlay simulation */}
              <motion.div 
                className={styles.wheelOverlay} 
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Configuration Panel */}
        <div className={styles.panel}>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'paint' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('paint')}
            >
              Paint
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'wheels' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('wheels')}
            >
              Wheels
            </button>
          </div>

          <div className={styles.content}>
            <AnimatePresence mode="wait">
              {activeTab === 'paint' ? (
                <motion.div 
                  key="paint"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={styles.optionsGrid}
                >
                  <h3 className="h3">Exterior Color</h3>
                  <p className="subtitle">{currentPaint.name}</p>
                  
                  <div className={styles.colorPalette}>
                    {paintColors.map((color) => (
                      <button
                        key={color.id}
                        className={`${styles.colorBtn} ${currentPaint.id === color.id ? styles.selectedColor : ''}`}
                        style={{ backgroundColor: color.hex }}
                        onClick={() => handleColorChange(color)}
                        aria-label={`Select ${color.name}`}
                      >
                        {currentPaint.id === color.id && (
                          <Check size={16} color={color.hex === '#FFFFFF' ? '#000' : '#FFF'} />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="wheels"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={styles.optionsGrid}
                >
                  <h3 className="h3">Wheel Design</h3>
                  <p className="subtitle">Forged for maximum performance</p>
                  
                  <div className={styles.wheelList}>
                    {wheelStyles.map((wheel) => (
                      <div 
                        key={wheel.id} 
                        className={`${styles.wheelCard} ${wheelStyle === wheel.id ? styles.selectedWheel : ''}`}
                        onClick={() => setWheelStyle(wheel.id)}
                      >
                        <div className={styles.wheelInfo}>
                          <h4>{wheel.name}</h4>
                          <span className={styles.wheelBadge}>{wheel.type}</span>
                        </div>
                        <div className={styles.radio}>
                          {wheelStyle === wheel.id && <div className={styles.radioInner} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
