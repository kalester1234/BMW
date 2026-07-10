"use client";

import React from 'react';
import SimpleHeader from '@/components/layout/SimpleHeader';
import SplitHero from '@/components/ui/SplitHero';
import GarageHero from '@/components/ui/GarageHero';
import PaintBooth from '@/components/ui/PaintBooth';
import Testimonials from '@/components/ui/Testimonials';
import Leaderboard from '@/components/ui/Leaderboard';
import TelemetryHUD from '@/components/ui/TelemetryHUD';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      
      {/* Simple Branding Header */}
      <SimpleHeader />

      {/* 1. Cinematic Split Hero Entrance */}
      <SplitHero />

      {/* 2. Gran Turismo Garage Stats Simulator */}
      <GarageHero />

      {/* 3. Interactive Paint Booth (Drive Away) */}
      <PaintBooth />

      {/* 4. Critics / Testimonials */}
      <Testimonials />

      {/* 5. Global Leaderboard (Minigame at the end) */}
      <Leaderboard />

    </main>
  );
}
