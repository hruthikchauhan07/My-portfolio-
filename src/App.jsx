import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';

function App() {
  // ... (smooth scroll logic remains the same)

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="global-glow" /> {/* Global Glow Overlay */}
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Hobbies />
        <Contact />
      </main>
    </div>
  );
}

export default App;
