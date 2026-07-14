"use client";

import React from 'react';
import SimpleHeader from '@/components/layout/SimpleHeader';
import { CarProvider } from '@/context/CarContext';

import DrivingModeSelector from '@/components/ui/DrivingModeSelector';
import HotspotExploration from '@/components/ui/HotspotExploration';
import VehicleConfigurator from '@/components/ui/VehicleConfigurator';
import PerformanceDashboard from '@/components/ui/PerformanceDashboard';
import InteriorShowcase from '@/components/ui/InteriorShowcase';
import PremiumMaterials from '@/components/ui/PremiumMaterials';
import ScrollingGallery from '@/components/ui/ScrollingGallery';
import TechnologyShowcase from '@/components/ui/TechnologyShowcase';
import OwnershipTimeline from '@/components/ui/OwnershipTimeline';
import CinematicShowcase from '@/components/ui/CinematicShowcase';
import styles from '../page.module.css';

export default function PrecisionEngineeringPage() {
  return (
    <main className={styles.main}>
      {/* Navigation Header */}
      <SimpleHeader />
      
      {/* 
        PREMIUM REDESIGNED SECTIONS (Wrapped in Provider for global state)
      */}
      <CarProvider>
        {/* We need some spacing from the top so it's not hidden behind the header */}
        <div style={{ paddingTop: '100px' }}>
          <DrivingModeSelector />
        </div>
        <HotspotExploration />
        <VehicleConfigurator />
        <PerformanceDashboard />
        <InteriorShowcase />
        <PremiumMaterials />
        <ScrollingGallery />
        <TechnologyShowcase />
        <OwnershipTimeline />
        <CinematicShowcase />
      </CarProvider>
    </main>
  );
}
