import React, { Suspense, lazy, useEffect } from 'react';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import './styles/base.css';
import './styles/components.css';
import './styles/cursor.css';
import { initCursor } from './utils/cursor';

// Lazy load sections for better performance
const Hero = lazy(() => import('./sections/Hero/Hero'));
const About = lazy(() => import('./sections/About/About'));
const Projects = lazy(() => import('./sections/Projects/Projects'));
const Skills = lazy(() => import('./sections/Skills/Skills'));
const Experience = lazy(() => import('./sections/Experience/Experience'));
const Contact = lazy(() => import('./sections/Contact/Contact'));

function App() {
  useEffect(() => {
    // Remove the initial HTML loader once React starts mounting
    const initialLoader = document.getElementById('initial-loader');
    if (initialLoader) {
      initialLoader.style.opacity = '0';
      setTimeout(() => initialLoader.remove(), 500);
    }

    // Initialize custom cursor
    initCursor();
  }, []);

  return (
    <>
      {/* Cosmic Video / CSS Background */}
      <Background />

      {/* Foreground Content */}
      <div className="content-layer">
        <Navbar />
        
        <main>
          <Suspense fallback={<div className="section-loader" />}>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </div>

      {/* Custom Cursor Element */}
      <div className="custom-cursor" id="custom-cursor"></div>
    </>
  );
}

export default App;
