import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SkillsProps {
  darkMode: boolean;
}

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'C', level: 85, description: 'Embedded systems and microcontroller programming' },
        { name: 'Python', level: 90, description: 'Automation, data analysis, and machine learning' },
        { name: 'MATLAB', level: 80, description: 'Mathematical modeling and simulation' },
      ],
    },
    {
      category: 'Hardware & Microcontrollers',
      skills: [
        { name: 'STM32', level: 85, description: 'Advanced microcontroller programming and peripherals' },
        { name: 'Arduino', level: 90, description: 'Rapid prototyping and sensor integration' },
      ],
    },
    {
      category: 'Design & CAD',
      skills: [
        { name: 'SolidWorks', level: 88, description: '3D modeling and mechanical design' },
        { name: 'Fusion 360', level: 82, description: 'Integrated CAD/CAM/CAE platform' },
        { name: 'Cura', level: 75, description: '3D printing and slicing optimization' },
      ],
    },
    {
      category: 'Simulation & Analysis',
      skills: [
        { name: 'Simulink', level: 80, description: 'Model-based design and simulation' },
        { name: 'Ansys', level: 70, description: 'Finite element analysis and CFD' },
      ],
    },
    {
      category: 'Electronics & PCB',
      skills: [
        { name: 'Altium', level: 75, description: 'PCB design and electronic circuit development' },
        { name: 'TinkerCAD', level: 85, description: 'Circuit simulation and prototyping' },
      ],
    },
    {
      category: 'Project Management',
      skills: [
        { name: 'Jira', level: 80, description: 'Agile project management and issue tracking' },
        { name: 'Trello', level: 85, description: 'Task organization and team collaboration' },
        { name: 'Confluence', level: 75, description: 'Documentation and knowledge management' },
      ],
    },
  ];

  return (
    <section id="skills" className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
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
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
            A comprehensive toolkit spanning programming, hardware design, simulation, and project management
          </p>
        </motion.div>

        {/* Interactive Skills Circuit Board */}
        <div className="relative mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            {/* Circuit Board Background */}
            <svg
              className="w-full h-96 opacity-20"
              viewBox="0 0 800 400"
              fill="none"
            >
              <defs>
                <pattern id="circuit-pattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path
                    d="M10,10 L40,10 M25,10 L25,40 M10,40 L40,40"
                    stroke={darkMode ? "#3b82f6" : "#1e40af"}
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
              
              {/* Circuit connections */}
              <motion.path
                d="M100,200 Q200,100 300,200 T500,200 T700,200"
                stroke={darkMode ? "#60a5fa" : "#3b82f6"}
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>

            {/* Skill nodes positioned over the circuit */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-4xl">
                {skillCategories.flatMap(category => 
                  category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="relative"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`w-16 h-16 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300 ${
                          hoveredSkill === skill.name
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-400 border-transparent shadow-lg'
                            : darkMode
                            ? 'bg-slate-800 border-blue-400 hover:border-cyan-400'
                            : 'bg-white border-blue-600 hover:border-cyan-500 shadow-md'
                        }`}
                      >
                        <span
                          className={`text-xs font-bold text-center ${
                            hoveredSkill === skill.name
                              ? 'text-white'
                              : darkMode
                              ? 'text-blue-400'
                              : 'text-blue-600'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </motion.div>

                      {/* Tooltip */}
                      {hoveredSkill === skill.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`absolute top-20 left-1/2 transform -translate-x-1/2 z-10 p-3 rounded-lg shadow-lg min-w-48 ${
                            darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
                          }`}
                        >
                          <div className={`text-sm font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {skill.name}
                          </div>
                          <div className={`text-xs mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {skill.description}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`flex-1 h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-200'}`}>
                              <motion.div
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {skill.level}%
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skill Categories List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + categoryIndex * 0.1 }}
              className={`p-6 rounded-lg ${
                darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between">
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className={`w-16 h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-200'}`}>
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: 1.5 + categoryIndex * 0.1 }}
                        />
                      </div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;