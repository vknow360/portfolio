import React from 'react';
import styles from './Background.module.css';

export default function Background() {
  return (
    <div className={styles.background}>
      {/* Video Background */}
      <video
        className={styles.video}
        autoPlay
        loop
        muted
        playsInline
        poster=""
      >
        <source src="/assets/cosmic-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay to ensure text stays readable */}
      <div className={styles.overlay}></div>
    </div>
  );
}
