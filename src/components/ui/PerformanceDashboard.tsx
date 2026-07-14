"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useSpring, animated } from 'react-spring';
import styles from './PerformanceDashboard.module.css';
import { Activity, Gauge, Zap } from 'lucide-react';

function Counter({ value, suffix = '', duration = 2000 }: { value: number, suffix?: string, duration?: number }) {
  const { number } = useSpring({
    from: { number: 0 },
    to: { number: value },
    delay: 200,
    config: { duration },
  });

  return (
    <animated.div className={styles.counterValue}>
      {number.to(n => `${Math.floor(n)}${suffix}`)}
    </animated.div>
  );
}

function CircularGauge({ value, max, label, icon: Icon }: { value: number, max: number, label: string, icon: React.ElementType }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / max) * circumference;

  return (
    <div className={styles.gaugeContainer}>
      <svg className={styles.svgGauge} width="160" height="160" viewBox="0 0 160 160">
        <circle 
          className={styles.gaugeBackground}
          cx="80" cy="80" r={radius} 
          strokeWidth="8"
        />
        <motion.circle 
          className={styles.gaugeProgress}
          cx="80" cy="80" r={radius} 
          strokeWidth="8"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className={styles.gaugeCenter}>
        <Icon size={24} className={styles.gaugeIcon} />
        <Counter value={value} />
      </div>
      <p className={styles.gaugeLabel}>{label}</p>
    </div>
  );
}

function Speedometer() {
  return (
    <div className={styles.speedometer}>
      <svg viewBox="0 0 200 120" className={styles.speedSvg}>
        <path 
          d="M 20 100 A 80 80 0 0 1 180 100" 
          fill="none" 
          stroke="rgba(255,255,255,0.1)" 
          strokeWidth="12" 
          strokeLinecap="round"
        />
        <motion.path 
          d="M 20 100 A 80 80 0 0 1 180 100" 
          fill="none" 
          stroke="var(--accent-color, var(--bmw-blue))" 
          strokeWidth="12" 
          strokeLinecap="round"
          strokeDasharray="251"
          initial={{ strokeDashoffset: 251 }}
          whileInView={{ strokeDashoffset: 251 * 0.2 }} // 80% full
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <motion.div 
        className={styles.needle}
        initial={{ rotate: -90 }}
        whileInView={{ rotate: 54 }} // Math mapping
        viewport={{ once: true }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.needlePointer} />
      </motion.div>
      <div className={styles.speedValue}>
        <Counter value={180} suffix=" MPH" duration={2000} />
      </div>
    </div>
  );
}

export default function PerformanceDashboard() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        <div className={styles.header}>
          <motion.h2 
            className="h2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            PERFORMANCE AT A GLANCE.
          </motion.h2>
          <motion.p 
            className="subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Real-time telemetry and power output.
          </motion.p>
        </div>

        <div className={styles.dashboard}>
          
          <div className={styles.gaugesRow}>
            <CircularGauge value={503} max={600} label="Horsepower" icon={Zap} />
            <CircularGauge value={479} max={600} label="lb-ft Torque" icon={Activity} />
            <CircularGauge value={7200} max={8000} label="Redline RPM" icon={Gauge} />
          </div>

          <div className={styles.centerStage}>
            <Speedometer />
            
            <div className={styles.statsGrid}>
              <motion.div 
                className={styles.statCard}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span className={styles.statLabel}>0-60 MPH</span>
                <Counter value={3.4} suffix="s" />
              </motion.div>
              
              <motion.div 
                className={styles.statCard}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <span className={styles.statLabel}>G-Force Lateral</span>
                <Counter value={1.04} suffix="g" />
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
