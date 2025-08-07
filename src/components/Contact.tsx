import React, { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Mail, Phone, Linkedin, Github, Send, MapPin } from "lucide-react"
import emailjs from "@emailjs/browser"

const YOUR_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const YOUR_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const YOUR_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID


interface ContactProps {
  darkMode: boolean
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle")

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault()
  //   setIsSubmitting(true)

  //   // Simulate form submission
  //   setTimeout(() => {
  //     setIsSubmitting(false)
  //     setSubmitStatus("success")
  //     setFormData({ name: "", email: "", subject: "", message: "" })

  //     setTimeout(() => {
  //       setSubmitStatus("idle")
  //     }, 3000)
  //   }, 2000)
  // }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
  
    try {
      await emailjs.send(
        YOUR_SERVICE_ID,       // e.g., "service_kdk3xa9"
        YOUR_TEMPLATE_ID,      // e.g., "template_ab12cd3"
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        YOUR_PUBLIC_KEY        // e.g., "j2AfkRMExxxxxx"
      )
  
      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      console.error("EmailJS error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => {
        setSubmitStatus("idle")
      }, 3000)
    }
  }
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "goelnakul505@gmail.com",
      href: "mailto:goelnakul505@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+61 434 818 140",
      href: "tel:+61434818140",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/nakulgoel",
      href: "https://www.linkedin.com/in/nakul-goel-376a39256/",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/nakulgoel",
      href: "https://github.com/nakulgoel",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Melbourne, Australia",
      href: "#",
    },
  ]

  return (
    <section
      id="contact"
      className={`py-20 ${darkMode ? "bg-slate-800" : "bg-gray-50"}`}
    >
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
              darkMode ? "text-white" : "text-gray-900"
            }`}
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
          <p
            className={`text-lg ${
              darkMode ? "text-gray-400" : "text-gray-600"
            } max-w-3xl mx-auto`}
          >
            Ready to collaborate on innovative engineering solutions? Let's
            connect and discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3
              className={`text-2xl font-bold mb-8 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Let's Connect
            </h3>

            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex items-center group"
                >
                  <div
                    className={`p-3 rounded-full mr-4 transition-colors ${
                      darkMode
                        ? "bg-slate-700 group-hover:bg-blue-600"
                        : "bg-gray-200 group-hover:bg-blue-500"
                    }`}
                  >
                    <info.icon
                      className={`w-5 h-5 transition-colors ${
                        darkMode
                          ? "text-blue-400 group-hover:text-white"
                          : "text-blue-600 group-hover:text-white"
                      }`}
                    />
                  </div>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {info.label}
                    </p>
                    {info.href !== "#" ? (
                      <a
                        href={info.href}
                        className={`text-lg font-semibold transition-colors ${
                          darkMode
                            ? "text-white hover:text-blue-400"
                            : "text-gray-900 hover:text-blue-600"
                        }`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p
                        className={`text-lg font-semibold ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {info.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Animated Robot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                className="opacity-60"
              >
                <motion.g
                  animate={{
                    rotate: [0, 5, -5, 0],
                    y: [0, -5, 0, 5, 0],
                  }}
                  transition={{ duration: 6, repeat: Infinity }}
                  style={{ transformOrigin: "100px 100px" }}
                >
                  {/* Robot Body */}
                  <rect
                    x="70"
                    y="80"
                    width="60"
                    height="80"
                    rx="8"
                    fill={darkMode ? "#3b82f6" : "#1e40af"}
                  />

                  {/* Robot Head */}
                  <rect
                    x="80"
                    y="50"
                    width="40"
                    height="35"
                    rx="5"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                  />

                  {/* Antenna */}
                  <line
                    x1="100"
                    y1="50"
                    x2="100"
                    y2="35"
                    stroke={darkMode ? "#60a5fa" : "#3b82f6"}
                    strokeWidth="2"
                  />
                  <circle cx="100" cy="35" r="3" fill="#fbbf24" />

                  {/* Eyes */}
                  <motion.circle
                    cx="90"
                    cy="62"
                    r="4"
                    fill="#fbbf24"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="110"
                    cy="62"
                    r="4"
                    fill="#fbbf24"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
                  />

                  {/* Mouth */}
                  <rect
                    x="95"
                    y="70"
                    width="10"
                    height="3"
                    rx="1.5"
                    fill="#fbbf24"
                  />

                  {/* Arms */}
                  <motion.rect
                    x="45"
                    y="90"
                    width="25"
                    height="12"
                    rx="6"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{ transformOrigin: "57px 96px" }}
                  />
                  <motion.rect
                    x="130"
                    y="90"
                    width="25"
                    height="12"
                    rx="6"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                    animate={{ rotate: [0, -15, 15, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{ transformOrigin: "142px 96px" }}
                  />

                  {/* Legs */}
                  <rect
                    x="82"
                    y="160"
                    width="12"
                    height="25"
                    rx="6"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                  />
                  <rect
                    x="106"
                    y="160"
                    width="12"
                    height="25"
                    rx="6"
                    fill={darkMode ? "#60a5fa" : "#3b82f6"}
                  />

                  {/* Chest Panel */}
                  <rect
                    x="85"
                    y="100"
                    width="30"
                    height="20"
                    rx="3"
                    fill={darkMode ? "#1e40af" : "#1e3a8a"}
                  />
                  <circle cx="92" cy="107" r="2" fill="#10b981" />
                  <circle cx="100" cy="107" r="2" fill="#f59e0b" />
                  <circle cx="108" cy="107" r="2" fill="#ef4444" />
                </motion.g>
              </svg>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode
                        ? "bg-slate-700 border-slate-600 text-white placeholder-gray-400"
                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                    }`}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode
                        ? "bg-slate-700 border-slate-600 text-white placeholder-gray-400"
                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                    }`}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode
                      ? "bg-slate-700 border-slate-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                  }`}
                  placeholder="Project Collaboration"
                />
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                    darkMode
                      ? "bg-slate-700 border-slate-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                  }`}
                  placeholder="Tell me about your project or how we can collaborate..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : submitStatus === "success"
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gradient-to-r from-blue-500 to-cyan-400 hover:shadow-lg"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Sending...
                  </>
                ) : submitStatus === "success" ? (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 bg-white rounded-full flex items-center justify-center"
                    >
                      ✓
                    </motion.div>
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>

              {submitStatus === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-500 text-center text-sm"
                >
                  Thank you for your message! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
