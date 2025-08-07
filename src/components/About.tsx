import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timelineItems = [
    {
      year: '2021',
      title: 'Started Mechatronics Engineering',
      institution: 'Deakin University',
      description: 'Began my journey in Mechatronics Engineering, focusing on the intersection of mechanical, electrical, and software systems.',
    },
    {
      year: '2023',
      title: 'Specialized in Automation & Robotics',
      institution: 'Deakin University',
      description: 'Deepened my expertise in automation systems, robotics, and advanced control systems.',
    },
    {
      year: '2024',
      title: 'Industry Experience',
      institution: 'Universal Motion Simulation',
      description: 'Gained hands-on experience as a Software Technician, working with PLCs and 6DOF robotic arms.',
    },
    {
      year: '2025',
      title: 'Graduation (Expected)',
      institution: 'Deakin University',
      description: 'Completing my Mechatronics Engineering degree with a focus on real-world problem solving.',
    },
  ];

  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Quote and description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <blockquote
              className={`text-2xl md:text-3xl font-light italic mb-8 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              "Engineering is not just about building things; it's about solving problems that matter and creating solutions that make a difference."
            </blockquote>
            
            <p className={`text-lg mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              As a Mechatronics Engineering student at Deakin University, I'm passionate about bridging the gap between theoretical knowledge and practical applications. My journey has been focused on automation, robotics, and developing innovative solutions to real-world challenges.
            </p>

            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              With hands-on experience in software development, hardware integration, and system design, I strive to create technology that enhances human capabilities and solves complex problems efficiently.
            </p>

            {/* Animated Robot SVG */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto lg:mx-0">
                <motion.g
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  style={{ transformOrigin: '100px 75px' }}
                >
                  {/* Robot Body */}
                  <rect x="80" y="60" width="40" height="50" rx="5" fill={darkMode ? "#3b82f6" : "#1e40af"} />
                  
                  {/* Robot Head */}
                  <rect x="85" y="40" width="30" height="25" rx="3" fill={darkMode ? "#60a5fa" : "#3b82f6"} />
                  
                  {/* Eyes */}
                  <motion.circle
                    cx="92"
                    cy="50"
                    r="3"
                    fill="#fbbf24"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="108"
                    cy="50"
                    r="3"
                    fill="#fbbf24"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
                  />
                  
                  {/* Arms */}
                  <motion.rect
                    x="60"
                    y="65"
                    width="20"
                    height="8"
                    rx="4"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{ transformOrigin: '70px 69px' }}
                  />
                  <motion.rect
                    x="120"
                    y="65"
                    width="20"
                    height="8"
                    rx="4"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{ transformOrigin: '130px 69px' }}
                  />
                  
                  {/* Legs */}
                  <rect x="88" y="110" width="8" height="20" rx="4" fill={darkMode ? "#60a5fa" : "#3b82f6"} />
                  <rect x="104" y="110" width="8" height="20" rx="4" fill={darkMode ? "#60a5fa" : "#3b82f6"} />
                </motion.g>
              </svg>
            </motion.div>
          </motion.div>

          {/* Right side - Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3
              className={`text-2xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              style={{ fontFamily: 'Orbitron, monospace' }}
            >
              Education & Experience Timeline
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className={`absolute left-4 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-blue-400' : 'bg-blue-600'}`}></div>

              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="relative flex items-start mb-8"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-2 w-4 h-4 rounded-full border-2 ${
                    darkMode ? 'bg-slate-800 border-blue-400' : 'bg-white border-blue-600'
                  }`}></div>

                  <div className="ml-12">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span className="text-blue-500 font-semibold">{item.year}</span>
                    </div>
                    
                    <h4 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.institution}
                      </span>
                    </div>
                    
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;