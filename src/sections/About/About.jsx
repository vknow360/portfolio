import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={styles.container}>
        <div className={`glass-card ${styles.card}`} ref={cardRef}>
          <div className={styles.content}>
            <div className={styles.textContent}>
              <h2 className="section-title">About Me</h2>
              <p>
                Hello! I'm <strong>Sunny Kumar Gupta</strong>, a passionate backend developer who thrives on building scalable and robust architectures.
                I also have decent experience building modern frontend applications using <strong>React</strong> and <strong>Svelte</strong>, which allows me to understand and connect the full stack effectively.
              </p>
              <p>
                Currently, I am expanding my horizons and deeply learning <strong>Generative AI</strong>.
                I'm fascinated by the possibilities of AI integration in modern software and actively exploring how to leverage these tools to build smarter applications.
              </p>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <h3>4+</h3>
                  <span>Years Coding</span>
                </div>
                <div className={styles.stat}>
                  <h3>20+</h3>
                  <span>Projects Completed</span>
                </div>
                <div className={styles.stat}>
                  <h3>100%</h3>
                  <span>Commitment</span>
                </div>
              </div>
            </div>

            <div className={styles.imageContent}>
              <div className={styles.imagePlaceholder}>
                <div className={styles.glow}></div>
                <img className={styles.image} src="/image.jpg" alt="Sunny Kumar Gupta" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
