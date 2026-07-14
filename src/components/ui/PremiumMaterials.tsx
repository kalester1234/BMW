"use client";

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import styles from './PremiumMaterials.module.css';

const materials = [
  { id: 'carbon', name: 'Carbon Fiber', desc: 'Lightweight and exceptionally strong', color: '#1a1a1a', texture: 'repeating-linear-gradient(45deg, #222 0px, #222 10px, #111 10px, #111 20px)' },
  { id: 'merino', name: 'Merino Leather', desc: 'Finest quality, flawless grain', color: '#8b4513', texture: 'radial-gradient(circle at center, #a0522d, #8b4513)' },
  { id: 'aluminum', name: 'Aluminum Rhombicle', desc: 'Sporty and technical ambiance', color: '#c0c0c0', texture: 'linear-gradient(135deg, #e0e0e0 25%, #c0c0c0 25%, #c0c0c0 50%, #e0e0e0 50%, #e0e0e0 75%, #c0c0c0 75%, #c0c0c0 100%)' },
  { id: 'alcantara', name: 'Alcantara', desc: 'Premium grip and motorsport feel', color: '#2c2c2c', texture: 'radial-gradient(circle, #3a3a3a, #1a1a1a)' }
];

function MaterialCard({ material }: { material: typeof materials[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the mouse movement for 3D effect
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Lighting effect
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["100%", "0%"]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const width = rect.width;
      const height = rect.height;
      const mouseXRaw = event.clientX - rect.left;
      const mouseYRaw = event.clientY - rect.top;
      const xPct = mouseXRaw / width - 0.5;
      const yPct = mouseYRaw / height - 0.5;
      x.set(xPct);
      y.set(yPct);
    }
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={styles.cardWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className={styles.cardContent} style={{ background: material.texture }}>
        {/* Dynamic glare effect based on mouse position */}
        <motion.div 
          className={styles.glare} 
          style={{ 
            background: `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.4) 0%, transparent 60%)` 
          }} 
        />
        
        <div className={styles.cardInfo} style={{ transform: "translateZ(30px)" }}>
          <h4 className={styles.materialName}>{material.name}</h4>
          <p className={styles.materialDesc}>{material.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function PremiumMaterials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h2">UNCOMPROMISING LUXURY.</h2>
          <p className="subtitle">Only the finest materials are selected for the interior.</p>
        </div>

        <div className={styles.grid}>
          {materials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      </div>
    </section>
  );
}
