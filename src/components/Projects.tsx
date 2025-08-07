import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Play } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: 'Mouse Maze - Autonomous Vehicle',
      description: 'Developed an autonomous vehicle capable of navigating through a maze using advanced sensor fusion and pathfinding algorithms. Implemented real-time obstacle detection and dynamic route optimization.',
      technologies: ['C++', 'Arduino', 'Ultrasonic Sensors', 'IMU', 'PID Control'],
      features: [
        'Real-time maze mapping',
        'Obstacle avoidance algorithms',
        'Optimal path calculation',
        'Sensor fusion for navigation'
      ],
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Single Inlet Multi-Outlet Drone Propulsion',
      description: 'Designed and prototyped an innovative drone propulsion system featuring a single inlet feeding multiple outlets for enhanced efficiency and maneuverability. Conducted extensive CFD analysis and wind tunnel testing.',
      technologies: ['SolidWorks', 'Ansys CFD', 'MATLAB', '3D Printing', 'Wind Tunnel Testing'],
      features: [
        'CFD flow analysis',
        'Aerodynamic optimization',
        'Prototype manufacturing',
        'Performance testing'
      ],
      image: 'https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Warman Competition Prototype',
      description: 'Built a competitive robot for the Warman Design and Build Competition, featuring autonomous navigation, object manipulation, and strategic task completion within time constraints.',
      technologies: ['Python', 'RaspberryPi', 'Computer Vision', 'Servo Motors', 'Sensors'],
      features: [
        'Autonomous navigation',
        'Object recognition',
        'Precision manipulation',
        'Competition strategy AI'
      ],
      image: 'https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Autonomous Pet Feeder',
      description: 'Created an IoT-enabled pet feeding system with scheduled feeding, portion control, and remote monitoring capabilities. Features mobile app integration and health tracking.',
      technologies: ['Arduino', 'ESP32', 'Mobile App', 'IoT', 'Servo Motors', 'Load Cells'],
      features: [
        'Scheduled feeding',
        'Portion control',
        'Remote monitoring',
        'Health analytics'
      ],
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#',
    },
  ];

  return (
    <section id="projects" className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-gray-50'}`}>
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
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
            Innovative solutions combining mechanical design, electronics, and software engineering
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`group relative overflow-hidden rounded-xl transition-all duration-300 ${
                darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-gray-200'
              } hover:shadow-2xl`}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Overlay buttons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                  className="absolute inset-0 flex items-center justify-center gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
                  >
                    <Play size={20} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-colors"
                  >
                    <Github size={20} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-cyan-500 text-white p-3 rounded-full shadow-lg hover:bg-cyan-600 transition-colors"
                  >
                    <ExternalLink size={20} />
                  </motion.button>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                
                <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 text-xs rounded-full ${
                        darkMode
                          ? 'bg-blue-900/30 text-blue-300 border border-blue-800'
                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Key Features:
                  </h4>
                  <ul className="grid grid-cols-2 gap-1">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className={`text-xs flex items-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated border */}
              <motion.div
                className="absolute inset-0 border-2 border-transparent rounded-xl"
                animate={{
                  borderColor: hoveredProject === index 
                    ? ['transparent', '#3b82f6', '#06b6d4', '#3b82f6', 'transparent']
                    : 'transparent'
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>

        {/* View More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
              darkMode
                ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white hover:shadow-lg'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg'
            }`}
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;