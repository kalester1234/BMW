"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './OwnershipTimeline.module.css';

const timelineSteps = [
  { title: 'Configure', desc: 'Design your ultimate driving machine with our premium configurator.' },
  { title: 'Reserve', desc: 'Secure your allocation with a priority deposit.' },
  { title: 'Production', desc: 'Watch your vehicle come to life at the Munich plant.' },
  { title: 'Delivery', desc: 'Experience the handover at the BMW Welt or your local center.' },
  { title: 'Ownership', desc: 'Join an exclusive community of enthusiasts.' }
];

export default function OwnershipTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h2">THE JOURNEY BEGINS.</h2>
          <p className="subtitle">From imagination to reality.</p>
        </div>

        <div className={styles.timelineWrapper}>
          <div className={styles.progressTrack}>
            <motion.div className={styles.progressBar} style={{ width: progressWidth }} />
          </div>

          <div className={styles.steps}>
            {timelineSteps.map((step, index) => {
              // Calculate when this specific step should activate based on scroll
              const stepActivationPoint = index / (timelineSteps.length - 1);
              const isActive = useTransform(scrollYProgress, 
                [stepActivationPoint - 0.1, stepActivationPoint], 
                [0, 1]
              );

              return (
                <div key={step.title} className={styles.step}>
                  <motion.div 
                    className={styles.node}
                    style={{
                      borderColor: useTransform(isActive, [0, 1], ["rgba(28, 105, 212, 0.2)", "rgba(28, 105, 212, 1)"]),
                      backgroundColor: useTransform(isActive, [0, 1], ["var(--light-bg)", "var(--white)"])
                    }}
                  >
                    <motion.div 
                      className={styles.nodeInner}
                      style={{ scale: isActive, opacity: isActive }}
                    />
                  </motion.div>
                  <div className={styles.stepContent}>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
