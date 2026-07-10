"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const TESTIMONIALS = [
  {
    quote: "A breathtaking machine that redefines what a performance coupe should be. The M4 Competition is an absolute triumph of engineering.",
    author: "TOP GEAR",
    rating: "10/10"
  },
  {
    quote: "With razor-sharp handling and an engine that never stops pulling, it delivers a driving experience that few cars on the road can match.",
    author: "CAR AND DRIVER",
    rating: "5 STARS"
  },
  {
    quote: "The benchmark for its class. It blends daily usability with track-ready aggression seamlessly. BMW's M division has outdone itself.",
    author: "MOTOR TREND",
    rating: "EDITOR'S CHOICE"
  }
];

export default function Testimonials() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          CRITICALLY ACCLAIMED
        </motion.h2>
        
        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i} 
              className={styles.card}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className={styles.quoteMark}>"</div>
              <p className={styles.quoteText}>{t.quote}</p>
              <div className={styles.authorSection}>
                <span className={styles.authorName}>{t.author}</span>
                <span className={styles.rating}>{t.rating}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
