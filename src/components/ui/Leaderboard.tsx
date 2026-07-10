"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Leaderboard.module.css';

type PlayerData = {
  id: string;
  rank: number;
  name: string;
  time: string;
  rawTime: number; // For sorting
  car: string;
  gap: string;
  telemetry: {
    topSpeed: string;
    maxGForce: string;
    avgRpm: string;
  }
};

const INITIAL_DATA: Record<string, PlayerData[]> = {
  "Nurburgring": [
    { id: "1", rank: 1, name: "GHOST_RIDER", time: "7:28.571", rawTime: 448.571, car: "M4 Comp", gap: "--", telemetry: { topSpeed: "185 MPH", maxGForce: "1.4G", avgRpm: "6,200" } },
    { id: "2", rank: 2, name: "CYBER_DRIFT", time: "7:31.024", rawTime: 451.024, car: "M4 Base", gap: "+02.453", telemetry: { topSpeed: "181 MPH", maxGForce: "1.2G", avgRpm: "5,900" } },
    { id: "3", rank: 3, name: "APEX_PRED", time: "7:34.992", rawTime: 454.992, car: "M4 Comp", gap: "+06.421", telemetry: { topSpeed: "182 MPH", maxGForce: "1.3G", avgRpm: "6,100" } },
  ],
  "Spa-Francorchamps": [
    { id: "4", rank: 1, name: "NEON_VIPER", time: "2:31.115", rawTime: 151.115, car: "M4 CSL", gap: "--", telemetry: { topSpeed: "190 MPH", maxGForce: "1.5G", avgRpm: "6,500" } },
    { id: "5", rank: 2, name: "GHOST_RIDER", time: "2:32.400", rawTime: 152.400, car: "M4 Comp", gap: "+01.285", telemetry: { topSpeed: "188 MPH", maxGForce: "1.4G", avgRpm: "6,300" } },
    { id: "6", rank: 3, name: "YOU (CURRENT)", time: "2:35.000", rawTime: 155.000, car: "M4 Base", gap: "+03.885", telemetry: { topSpeed: "180 MPH", maxGForce: "1.2G", avgRpm: "5,800" } },
  ],
  "Laguna Seca": [
    { id: "7", rank: 1, name: "APEX_PRED", time: "1:33.420", rawTime: 93.420, car: "M4 Comp", gap: "--", telemetry: { topSpeed: "145 MPH", maxGForce: "1.3G", avgRpm: "5,900" } },
    { id: "8", rank: 2, name: "CORKSCREW_KING", time: "1:34.100", rawTime: 94.100, car: "M4 Base", gap: "+00.680", telemetry: { topSpeed: "142 MPH", maxGForce: "1.2G", avgRpm: "5,700" } },
    { id: "9", rank: 3, name: "NEON_VIPER", time: "1:35.550", rawTime: 95.550, car: "M4 CSL", gap: "+02.130", telemetry: { topSpeed: "148 MPH", maxGForce: "1.4G", avgRpm: "6,100" } },
  ]
};

const TRACKS = ["Nurburgring", "Spa-Francorchamps", "Laguna Seca"];

export default function Leaderboard() {
  const [activeTrack, setActiveTrack] = useState<string>("Nurburgring");
  const [leaderboard, setLeaderboard] = useState<Record<string, PlayerData[]>>(INITIAL_DATA);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  
  // Minigame State
  const [isMinigameActive, setIsMinigameActive] = useState(false);
  const [minigameState, setMinigameState] = useState<"IDLE" | "READY" | "GO" | "FINISHED">("IDLE");
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);

  const currentData = leaderboard[activeTrack];

  const handleTrackChange = (track: string) => {
    setActiveTrack(track);
    setExpandedRow(null);
  };

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  // Minigame Logic
  useEffect(() => {
    if (minigameState === "READY") {
      const delay = Math.floor(Math.random() * 2000) + 1000; // 1-3 seconds
      const timeout = setTimeout(() => {
        setMinigameState("GO");
        setStartTime(performance.now());
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [minigameState]);

  const handleMinigameAction = () => {
    if (minigameState === "IDLE") {
      setMinigameState("READY");
    } else if (minigameState === "READY") {
      // Jump start!
      setMinigameState("FINISHED");
      setReactionTime(-1); // Indicator for Jump Start
    } else if (minigameState === "GO") {
      const rt = performance.now() - startTime;
      setReactionTime(rt);
      setMinigameState("FINISHED");
      submitScore(rt);
    } else if (minigameState === "FINISHED") {
      // Reset
      setMinigameState("IDLE");
      setReactionTime(null);
      setIsMinigameActive(false);
    }
  };

  const submitScore = (rt: number) => {
    if (rt < 0) return;
    
    // We'll calculate a fake "Time Attack" lap time based on reaction time
    // If you get a 200ms reaction, you get an amazing lap time!
    const baseRaw = INITIAL_DATA[activeTrack][0].rawTime; // The #1 time
    
    // The perfect reaction is 0ms, which gives you exactly the #1 time - 0.5s
    // A 300ms reaction gives you #1 time + some penalty
    const penalty = (rt / 1000) * 10; 
    const finalRaw = baseRaw - 0.5 + penalty;
    
    // Format mm:ss.ms
    const minutes = Math.floor(finalRaw / 60);
    const seconds = Math.floor(finalRaw % 60);
    const ms = Math.floor((finalRaw % 1) * 1000);
    const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
    
    const newEntry: PlayerData = {
      id: Date.now().toString(),
      rank: 0, // calculated below
      name: "YOU (NEW SCORE)",
      time: timeStr,
      rawTime: finalRaw,
      car: "M4 Comp",
      gap: "", // calculated below
      telemetry: {
        topSpeed: "192 MPH",
        maxGForce: "1.6G",
        avgRpm: "6,800"
      }
    };
    
    setLeaderboard(prev => {
      const updatedTrackData = [...prev[activeTrack], newEntry];
      updatedTrackData.sort((a, b) => a.rawTime - b.rawTime);
      
      // Recalculate ranks and gaps
      const bestTime = updatedTrackData[0].rawTime;
      return {
        ...prev,
        [activeTrack]: updatedTrackData.map((entry, idx) => {
          let gapStr = "--";
          if (idx > 0) {
            const gapRaw = entry.rawTime - bestTime;
            const gapS = Math.floor(gapRaw);
            const gapMs = Math.floor((gapRaw % 1) * 1000);
            gapStr = `+${gapS.toString().padStart(2, '0')}.${gapMs.toString().padStart(3, '0')}`;
          }
          return { ...entry, rank: idx + 1, gap: gapStr };
        })
      };
    });
  };

  return (
    <section className={styles.container}>
      <div className={styles.gridBg} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.title}>GLOBAL LEADERBOARD</h2>
          <span className={styles.subtitle}>TRACK: {activeTrack.toUpperCase()}</span>
          
          {/* Track Selector */}
          <div className={styles.trackSelector}>
            {TRACKS.map(track => (
              <button 
                key={track} 
                onClick={() => handleTrackChange(track)}
                className={`${styles.trackBtn} ${activeTrack === track ? styles.activeTrack : ''}`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableContainer}>
          <div className={styles.tableHeader}>
            <span>RANK</span>
            <span>PILOT</span>
            <span>TIME</span>
            <span>CHASSIS</span>
            <span>GAP</span>
          </div>
          
          <div className={styles.tableBody}>
            <AnimatePresence mode="popLayout">
              {currentData.map((row) => (
                <motion.div 
                  key={row.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div 
                    className={`${styles.row} ${row.name.includes("YOU") ? styles.playerRow : ''}`}
                    onClick={() => toggleRow(row.id)}
                  >
                    <span className={styles.rank}>{row.rank}</span>
                    <span className={styles.name}>{row.name}</span>
                    <span className={styles.time}>{row.time}</span>
                    <span className={styles.car}>{row.car}</span>
                    <span className={styles.gap}>{row.gap}</span>
                  </div>
                  
                  {/* Expanded Telemetry Data */}
                  <AnimatePresence>
                    {expandedRow === row.id && (
                      <motion.div 
                        className={styles.expandedTelemetry}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <div className={styles.telemetryGrid}>
                          <div className={styles.telemetryItem}>
                            <span className={styles.telemetryLabel}>TOP SPEED</span>
                            <span className={styles.telemetryValue}>{row.telemetry.topSpeed}</span>
                          </div>
                          <div className={styles.telemetryItem}>
                            <span className={styles.telemetryLabel}>MAX G-FORCE</span>
                            <span className={styles.telemetryValue}>{row.telemetry.maxGForce}</span>
                          </div>
                          <div className={styles.telemetryItem}>
                            <span className={styles.telemetryLabel}>AVG RPM</span>
                            <span className={styles.telemetryValue}>{row.telemetry.avgRpm}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <motion.div 
          className={styles.actionArea}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button 
            className={styles.startBtn}
            onClick={() => setIsMinigameActive(true)}
          >
            [ INITIALIZE TIME ATTACK ]
          </button>
        </motion.div>
      </div>

      {/* Minigame Modal */}
      <AnimatePresence>
        {isMinigameActive && (
          <motion.div 
            className={styles.minigameOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.minigameBox}>
              <h3 className={styles.minigameTitle}>TIME ATTACK: REACTION TEST</h3>
              <p className={styles.minigameDesc}>Wait for the green light, then click as fast as possible to set your lap time!</p>
              
              <div className={styles.lightsContainer}>
                <div className={`${styles.light} ${minigameState === "READY" ? styles.redLight : ''} ${minigameState === "GO" ? styles.greenLight : ''}`} />
                <div className={`${styles.light} ${minigameState === "READY" ? styles.redLight : ''} ${minigameState === "GO" ? styles.greenLight : ''}`} />
                <div className={`${styles.light} ${minigameState === "READY" ? styles.redLight : ''} ${minigameState === "GO" ? styles.greenLight : ''}`} />
              </div>

              <div className={styles.minigameResult}>
                {minigameState === "FINISHED" && reactionTime !== null && (
                  reactionTime < 0 
                    ? <span className={styles.jumpStart}>JUMP START! INVALID LAP.</span>
                    : <span className={styles.validTime}>REACTION TIME: {reactionTime.toFixed(0)}ms</span>
                )}
              </div>

              <button 
                className={styles.minigameBtn}
                onClick={handleMinigameAction}
              >
                {minigameState === "IDLE" ? "START ENGINE" : 
                 minigameState === "FINISHED" ? "CLOSE & VIEW LEADERBOARD" : 
                 "ACCELERATE!"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
