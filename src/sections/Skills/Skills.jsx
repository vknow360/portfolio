import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Skills.module.css';

// Importing specific icons
import { 
  FaJava, FaPython, FaNodeJs, FaReact, FaAws, FaGithub, FaAndroid, FaCode
} from 'react-icons/fa';
import { 
  SiCplusplus, SiJavascript, SiGo, 
  SiSvelte, SiDjango, SiFirebase, SiMongodb, SiPostgresql, 
  SiVercel, SiRender, SiRedis, SiOpenai
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Golang', icon: <SiGo /> },
      { name: 'Python', icon: <FaPython /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'C/C++', icon: <SiCplusplus /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
    ]
  },
  {
    title: 'Backend & Cloud',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs /> },
      { name: 'Django', icon: <SiDjango /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'Redis', icon: <SiRedis /> },
      { name: 'AWS', icon: <FaAws /> },
      { name: 'Firebase', icon: <SiFirebase /> },
    ]
  },
  {
    title: 'Frontend & Mobile',
    skills: [
      { name: 'React', icon: <FaReact /> },
      { name: 'React Native', icon: <FaReact /> },
      { name: 'Svelte', icon: <SiSvelte /> },
      { name: 'Android Studio', icon: <FaAndroid /> },
    ]
  },
  {
    title: 'Tools & AI',
    skills: [
      { name: 'Gen AI & LLMs', icon: <SiOpenai /> },
      { name: 'Git & GitHub', icon: <FaGithub /> },
      { name: 'VS Code', icon: <FaCode /> },
    ]
  }
];

export default function Skills() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className={styles.skills} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className={styles.subtitle}>
            A constantly evolving toolset focused on scalable backend architectures and modern web technologies.
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className={`glass-card ${styles.categoryCard}`}
              ref={el => cardsRef.current[index] = el}
            >
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <div className={styles.skillList}>
                {category.skills.map(skill => (
                  <div key={skill.name} className={`${styles.skillItem} interactive`}>
                    <span className={styles.skillIcon}>{skill.icon}</span>
                    <span className={styles.skillName}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
