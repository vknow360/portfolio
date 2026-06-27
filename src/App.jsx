import React, { useEffect } from 'react';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import './styles/base.css';
import './styles/components.css';
import './styles/cursor.css';
import { initCursor } from './utils/cursor';

// Statically import all sections for immediate loading
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Contact from './sections/Contact/Contact';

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
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Custom Cursor Element */}
      <div className="custom-cursor" id="custom-cursor"></div>
    </>
  );
}

export default App;
