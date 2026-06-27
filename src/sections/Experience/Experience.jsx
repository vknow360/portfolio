import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Experience.module.css';

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    id: 1,
    role: "Executive Member",
    organization: "MMMUT Reso",
    duration: "Present",
    description: "Contributing to the Tech Society at MMMUT Gorakhpur. Organizing technical events, mentoring juniors, and building collaborative projects.",
  },
  {
    id: 2,
    role: "Freelance Developer",
    organization: "Independent",
    duration: "Present",
    description: "Developing full-stack web and mobile applications for various clients. Focusing on scalable architectures, clean UI/UX, and performance optimization.",
  }
];

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate central line
      gsap.fromTo(lineRef.current,
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: true,
          }
        }
      );

      // Animate items
      itemsRef.current.forEach((item, index) => {
        const direction = index % 2 === 0 ? -50 : 50;
        gsap.fromTo(item,
          { x: direction, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.8,
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className={styles.experience} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.line} ref={lineRef}></div>
          
          {experienceData.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
              ref={el => itemsRef.current[index] = el}
            >
              <div className={styles.node}></div>
              <div className={`glass-card ${styles.card} interactive`}>
                <span className={styles.duration}>{exp.duration}</span>
                <h3 className={styles.role}>{exp.role}</h3>
                <h4 className={styles.organization}>{exp.organization}</h4>
                <p className={styles.description}>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
