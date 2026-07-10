"use client";

import React, { useState } from 'react';
import styles from './PaintBooth.module.css';

const COLORS = [
  { name: 'Titanium Silver', hex: 'transparent' },
  { name: 'Sao Paulo Yellow', hex: '#d3c22b' },
  { name: 'Isle of Man Green', hex: '#004b38' },
  { name: 'Toronto Red', hex: '#9b111e' },
  { name: 'Portimao Blue', hex: '#00235e' }
];

export default function PaintBooth() {
  const [activeColor, setActiveColor] = useState(COLORS[0]);

  return (
    <section className={styles.container}>
      
      <div className={styles.carStage}>
        <img src="/bmw-car.png" alt="BMW M4 Base" className={styles.carBase} />
        <div 
          className={styles.colorLayer} 
          style={{ backgroundColor: activeColor.hex }} 
        />
      </div>

      <div className={styles.uiPanel}>
        <div className={styles.panelTitle}>
          PAINT SELECTION // <span style={{color: '#00ffcc'}}>{activeColor.name}</span>
        </div>
        
        <div className={styles.swatchContainer}>
          {COLORS.map((c) => (
            <button 
              key={c.name}
              className={`${styles.swatch} ${activeColor.name === c.name ? styles.active : ''}`}
              style={{ backgroundColor: c.hex === 'transparent' ? '#ccc' : c.hex }}
              onClick={() => setActiveColor(c)}
              title={c.name}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
