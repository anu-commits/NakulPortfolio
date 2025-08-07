import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [robotMode, setRobotMode] = useState(false);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Easter egg: Robot Mode activation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const sequence = 'robot';
      const keys = e.key.toLowerCase();
      
      // Simple implementation - you could make this more sophisticated
      if (keys === 'r' && !robotMode) {
        let currentSequence = 'r';
        const checkSequence = (event: KeyboardEvent) => {
          currentSequence += event.key.toLowerCase();
          if (currentSequence === sequence) {
            setRobotMode(true);
            document.removeEventListener('keydown', checkSequence);
            setTimeout(() => setRobotMode(false), 5000); // Reset after 5 seconds
          } else if (!sequence.startsWith(currentSequence)) {
            currentSequence = '';
            document.removeEventListener('keydown', checkSequence);
          }
        };
        document.addEventListener('keydown', checkSequence);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [robotMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-slate-900 text-white' : 'bg-white text-gray-900'
    }`}>
      {/* Robot Mode Easter Egg */}
      <AnimatePresence>
        {robotMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-center"
            >
              <div className="text-6xl mb-4">🤖</div>
              <h2 className="text-4xl font-bold text-blue-400 mb-2" style={{ fontFamily: 'Orbitron, monospace' }}>
                ROBOT MODE ACTIVATED!
              </h2>
              <p className="text-xl text-cyan-400">
                Beep boop! Engineering mode engaged! 🔧⚡
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      <style>
        {`
          * {
            font-family: 'Inter', sans-serif;
          }
          
          h1, h2, h3, .font-orbitron {
            font-family: 'Orbitron', monospace;
          }
          
          html {
            scroll-behavior: smooth;
          }
          
          /* Custom scrollbar */
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: ${darkMode ? '#1e293b' : '#f1f5f9'};
          }
          
          ::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, #3b82f6, #06b6d4);
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(to bottom, #2563eb, #0891b2);
          }
        `}
      </style>

      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode} />
      <Skills darkMode={darkMode} />
      <Projects darkMode={darkMode} />
      <Experience darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;