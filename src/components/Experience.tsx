import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, ChevronDown, ChevronUp, Briefcase } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [expandedExperience, setExpandedExperience] = useState<number | null>(0);

  const experiences = [
    {
      title: 'Software Technician',
      company: 'Universal Motion Simulation',
      location: 'Melbourne, Australia',
      period: 'July 2024 - October 2024',
      type: 'Internship',
      description: 'Gained hands-on experience in industrial automation and robotics, working with cutting-edge motion simulation systems.',
      responsibilities: [
        'Programmed and configured PLCs for industrial automation systems',
        'Operated and maintained 6DOF robotic arms for precision tasks',
        'Performed sensor alignment and calibration for motion simulation equipment',
        'Collaborated with engineering teams on system integration projects',
        'Troubleshot hardware and software issues in real-time production environments',
        'Documented technical procedures and maintenance protocols'
      ],
      skills: ['PLC Programming', '6DOF Robotics', 'Sensor Calibration', 'Industrial Automation', 'System Integration', 'Technical Documentation'],
      achievements: [
        'Improved sensor alignment accuracy by 15% through optimized calibration procedures',
        'Reduced system downtime by implementing preventive maintenance protocols',
        'Successfully integrated new robotic arm configurations for enhanced precision'
      ]
    },
    {
      title: 'Mechatronics Engineering Student',
      company: 'Deakin University',
      location: 'Melbourne, Australia',
      period: '2021 - 2025 (Expected)',
      type: 'Education',
      description: 'Comprehensive study in mechatronics engineering with focus on automation, robotics, and system integration.',
      responsibilities: [
        'Completed advanced coursework in control systems and robotics',
        'Participated in hands-on laboratory sessions and design projects',
        'Collaborated on team-based engineering challenges and competitions',
        'Conducted research on autonomous systems and machine learning applications',
        'Developed prototypes using various CAD software and manufacturing techniques'
      ],
      skills: ['Control Systems', 'Robotics', 'CAD Design', 'System Modeling', 'Project Management', 'Research & Development'],
      achievements: [
        'Maintained high academic performance throughout the program',
        'Led multiple successful team projects in robotics and automation',
        'Presented research findings at university engineering symposiums'
      ]
    }
  ];

  return (
    <section id="experience" className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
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
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
            Professional experience and educational journey in mechatronics engineering
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className={`absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 transform md:-translate-x-0.5 ${
            darkMode ? 'bg-blue-400' : 'bg-blue-600'
          }`}></div>

          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className={`absolute left-6 md:left-1/2 w-6 h-6 rounded-full border-4 transform md:-translate-x-1/2 z-10 ${
                darkMode ? 'bg-slate-900 border-blue-400' : 'bg-white border-blue-600'
              }`}>
                <div className="absolute inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
              </div>

              {/* Content */}
              <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
              }`}>
                <motion.div
                  className={`p-6 rounded-xl shadow-lg transition-all duration-300 ${
                    darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
                  } hover:shadow-xl`}
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-5 h-5 text-blue-500" />
                        <span className={`text-sm px-3 py-1 rounded-full ${
                          experience.type === 'Internship'
                            ? 'bg-green-100 text-green-800 border border-green-200'
                            : 'bg-purple-100 text-purple-800 border border-purple-200'
                        }`}>
                          {experience.type}
                        </span>
                      </div>
                      
                      <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {experience.title}
                      </h3>
                      
                      <h4 className="text-lg font-semibold text-blue-500 mb-2">
                        {experience.company}
                      </h4>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                            {experience.period}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                            {experience.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setExpandedExperience(
                        expandedExperience === index ? null : index
                      )}
                      className={`p-2 rounded-full transition-colors ${
                        darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
                      }`}
                    >
                      {expandedExperience === index ? (
                        <ChevronUp className="w-5 h-5 text-blue-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-blue-500" />
                      )}
                    </motion.button>
                  </div>

                  {/* Description */}
                  <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {experience.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {experience.skills.slice(0, 4).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className={`px-3 py-1 text-xs rounded-full ${
                          darkMode
                            ? 'bg-blue-900/30 text-blue-300 border border-blue-800'
                            : 'bg-blue-100 text-blue-800 border border-blue-200'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                    {experience.skills.length > 4 && (
                      <span className={`px-3 py-1 text-xs rounded-full ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        +{experience.skills.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Expanded Content */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedExperience === index ? 'auto' : 0,
                      opacity: expandedExperience === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {expandedExperience === index && (
                      <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                        {/* Responsibilities */}
                        <div className="mb-4">
                          <h5 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Key Responsibilities:
                          </h5>
                          <ul className="space-y-1">
                            {experience.responsibilities.map((responsibility, respIndex) => (
                              <li
                                key={respIndex}
                                className={`text-xs flex items-start ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                              >
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                                {responsibility}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Achievements */}
                        <div className="mb-4">
                          <h5 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Key Achievements:
                          </h5>
                          <ul className="space-y-1">
                            {experience.achievements.map((achievement, achIndex) => (
                              <li
                                key={achIndex}
                                className={`text-xs flex items-start ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                              >
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* All Skills */}
                        <div>
                          <h5 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Technologies & Skills:
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {experience.skills.map((skill, skillIndex) => (
                              <span
                                key={skillIndex}
                                className={`px-2 py-1 text-xs rounded-full ${
                                  darkMode
                                    ? 'bg-slate-700 text-gray-300 border border-slate-600'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200'
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;