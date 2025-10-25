import React from "react";
import "./Hero.css";
import { motion } from "framer-motion";

// Variants for the text content
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2, duration: 0.6, ease: "easeOut" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Text for the paragraph
const Hero = () => {
  const paraText = `From the streets of India to your home, experience the warmth, aroma, and soul of real chai. Every sip tells a story, every cup brings comfort, memories, and happiness into your day.`;

  return (
    <div className="hero">
      
      <div className="hero-main-content">

        {/* 1. TEXT CONTENT (Left Side) */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants}>
            The Taste of <span className="hindi">चाय</span>
          </motion.h1>
          <motion.p variants={itemVariants}>{paraText}</motion.p>

          <motion.div className="hero-buttons" variants={containerVariants}>
            <motion.button className="primary-btn" variants={itemVariants}>
              Order Now
            </motion.button>
            <motion.button className="secondary-btn" variants={itemVariants}>
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>

        {/* 2. IMAGE CONTENT (Right Side) - CUP ONLY */}
        <motion.div 
          className="hero-image-stack"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
        >
          {/* --- TRAY IMAGE IS REMOVED --- */}
          <motion.img 
            src="/images/cup.png" /* <-- Using the cup image */
            alt="Chai Cup" 
            className="hero-cup-only" /* New class name */
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          />
        </motion.div>

      </div>
      
      {/* Decorative Leaves */}
      <img src="/images/leaf.png" alt="leaf" className="leaf leaf1" />
      <img src="/images/leaf2.png" alt="leaf" className="leaf leaf2" />
      <img src="/images/leaf.png" alt="leaf" className="leaf leaf3" />
      <img src="/images/leaf2.png" alt="leaf" className="leaf leaf4" />
    </div>
  );
};

export default Hero;