"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import GarageHero from '@/components/ui/GarageHero';
import PaintBooth from '@/components/ui/PaintBooth';
import TelemetryHUD from '@/components/ui/TelemetryHUD';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar activePath="/" />

      {/* Global Telemetry HUD (Speedometer) */}
      <TelemetryHUD />

      {/* 1. Gran Turismo Garage Simulator Hero */}
      <GarageHero />

      {/* 2. Interactive Paint Booth */}
      <PaintBooth />

    </main>
  );
}
