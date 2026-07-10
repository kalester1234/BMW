"use client";

import React, { useState, useRef } from 'react';
import styles from './EngineStart.module.css';

export default function EngineStart() {
  const [isRevving, setIsRevving] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = () => {
    if (!audioRef.current) {
      // Public domain car engine revving sound
      audioRef.current = new Audio("https://actions.google.com/sounds/v1/transportation/car_revving.ogg");
    }
    
    setIsRevving(true);
    document.body.classList.add('shake-active');
    
    audioRef.current.currentTime = 0;
    audioRef.current.play();

    // Stop shaking after 2.5 seconds
    setTimeout(() => {
      setIsRevving(false);
      document.body.classList.remove('shake-active');
    }, 2500);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.engineButton} onMouseDown={handleStart}>
          <div className={styles.ring}>
            <span style={{ fontSize: '0.65rem' }}>ENGINE</span>
            <span style={{ fontSize: '1.4rem', margin: '2px 0' }}>START</span>
            <span style={{ fontSize: '0.65rem' }}>STOP</span>
          </div>
        </div>
      </div>
      
      {isRevving && <div className={styles.redFlash} />}
    </>
  );
}
