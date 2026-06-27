import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animation
      gsap.fromTo(nameRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
      );

      gsap.fromTo(textRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.8, ease: 'power3.out' }
      );

      // Fade out on scroll
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        opacity: 0,
        y: -100
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className={styles.hero} ref={containerRef}>
      <div className={styles.content}>
        <p className={styles.greeting} ref={textRef}>Hello, Universe. I am</p>
        <h1 className={styles.title} ref={nameRef}>Sunny Kumar<br />Gupta</h1>
        <h2 className={styles.subtitle}>Backend Developer</h2>
        <p className={styles.bio}>
          I am a passionate backend developer and Gen AI enthusiast.
        </p>
        <div className={styles.ctaGroup}>
          <a href="#projects" className="glow-button interactive">View My Work</a>
          <a href="#contact" className={styles.secondaryBtn + " interactive"}>Contact Me</a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Scroll to explore</span>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
      </div>
    </section>
  );
}
