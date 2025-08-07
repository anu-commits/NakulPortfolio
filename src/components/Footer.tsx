import React from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

interface FooterProps {
  darkMode: boolean
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/nakulgoel",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/nakul-goel-376a39256/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:goelnakul505@gmail.com",
      label: "Email",
    },
  ]

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer
      className={`py-12 ${
        darkMode
          ? "bg-slate-900 border-t border-slate-800"
          : "bg-white border-t border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <span
                  className="text-white font-bold text-lg"
                  style={{ fontFamily: "Orbitron, monospace" }}
                >
                  NG
                </span>
              </div>
              <div>
                <h3
                  className={`text-lg font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Nakul Goel
                </h3>
                <p
                  className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Mechatronics Engineer
                </p>
              </div>
            </motion.div>
            <p
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              } mb-4`}
            >
              Passionate about automation, robotics, and creating innovative
              solutions that bridge the gap between mechanical and digital
              systems.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-full transition-colors ${
                    darkMode
                      ? "bg-slate-800 text-gray-400 hover:bg-blue-600 hover:text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-blue-500 hover:text-white"
                  }`}
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className={`text-lg font-semibold mb-4 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link, index) => (
                <motion.button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  whileHover={{ x: 5 }}
                  className={`text-left text-sm transition-colors ${
                    darkMode
                      ? "text-gray-400 hover:text-blue-400"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className={`text-lg font-semibold mb-4 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Get In Touch
            </h4>
            <div className="space-y-2">
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                📧 goelnakul505@gmail.com
              </p>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                📱 +61 434 818 140
              </p>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                📍 Melbourne, Australia
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("#contact")}
              className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm rounded-lg font-medium hover:shadow-lg transition-shadow"
            >
              Let's Collaborate
            </motion.button>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className={`pt-8 border-t ${
            darkMode ? "border-slate-800" : "border-gray-200"
          }`}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                © {currentYear} Nakul Goel. Made with
              </p>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              </motion.div>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                and lots of coffee ☕
              </p>
            </div>

            {/* <div className="flex items-center gap-4 text-sm">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className={`transition-colors ${
                  darkMode
                    ? "text-gray-400 hover:text-blue-400"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Privacy Policy
              </motion.button>
              <span className={darkMode ? "text-slate-700" : "text-gray-300"}>
                |
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className={`transition-colors ${
                  darkMode
                    ? "text-gray-400 hover:text-blue-400"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Terms of Service
              </motion.button>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
