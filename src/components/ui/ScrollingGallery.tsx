"use client";

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ScrollingGallery.module.css';

gsap.registerPlugin(ScrollTrigger);

const slides = [
  { id: 1, title: 'Dynamic Stance', image: '/bmw-car.png' },
  { id: 2, title: 'Aggressive Rear', image: '/bmw-back.png' },
  { id: 3, title: 'Iconic Profile', image: '/bmw-car.png' },
  { id: 4, title: 'Track Ready', image: '/bmw-back.png' }
];

export default function ScrollingGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      const totalWidth = slider.scrollWidth - window.innerWidth;
      
      // Horizontal Scroll Animation
      gsap.to(slider, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalWidth}`,
        }
      });

      // Parallax effect on images within slides
      const images = gsap.utils.toArray(`.${styles.slideImage}`) as HTMLElement[];
      images.forEach((img) => {
        gsap.fromTo(img, 
          { x: -50, scale: 1.1, opacity: 0.8 },
          {
            x: 50,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: gsap.getById("horizontal-scroll") || undefined, // Note: GSAP 3.8+ supports containerAnimation but it requires careful setup, we can use simple scrub on the main trigger
              start: "left right",
              end: "right left",
              scrub: true,
            }
          }
        );
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.sliderContainer} ref={sliderRef}>
        
        <div className={styles.introSlide}>
          <h2 className="h1">BORN FOR THE TRACK.</h2>
          <p className="subtitle">Swipe through the visual legacy.</p>
        </div>

        {slides.map((slide) => (
          <div key={slide.id} className={styles.slide}>
            <div className={styles.imageWrapper}>
              <img src={slide.image} alt={slide.title} className={styles.slideImage} />
            </div>
            <div className={styles.caption}>
              <h3>{slide.title}</h3>
            </div>
          </div>
        ))}
        
        <div className={styles.outroSlide}>
          <h2 className="h2">EXPERIENCE IT.</h2>
        </div>

      </div>
    </section>
  );
}
