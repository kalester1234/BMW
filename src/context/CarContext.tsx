"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type DrivingMode = 'Eco' | 'Comfort' | 'Sport' | 'SportPlus';

interface CarContextType {
  drivingMode: DrivingMode;
  setDrivingMode: (mode: DrivingMode) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  wheelStyle: string;
  setWheelStyle: (style: string) => void;
}

const CarContext = createContext<CarContextType | undefined>(undefined);

export function CarProvider({ children }: { children: ReactNode }) {
  const [drivingMode, setDrivingMode] = useState<DrivingMode>('Comfort');
  // Default accent color is a neutral metallic grey, or BMW blue
  const [accentColor, setAccentColor] = useState<string>('#1c69d4'); 
  const [wheelStyle, setWheelStyle] = useState<string>('style-1');

  return (
    <CarContext.Provider
      value={{
        drivingMode,
        setDrivingMode,
        accentColor,
        setAccentColor,
        wheelStyle,
        setWheelStyle
      }}
    >
      <div 
        style={{ 
          '--accent-color': accentColor,
          '--mode-color': drivingMode === 'Sport' ? '#e32400' : drivingMode === 'SportPlus' ? '#a50000' : drivingMode === 'Eco' ? '#00b050' : '#1c69d4',
          '--transition-slow': '0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        } as React.CSSProperties}
        className="car-theme-wrapper"
      >
        {children}
      </div>
    </CarContext.Provider>
  );
}

export function useCar() {
  const context = useContext(CarContext);
  if (context === undefined) {
    throw new Error('useCar must be used within a CarProvider');
  }
  return context;
}
