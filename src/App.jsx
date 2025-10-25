import React, { useState, useEffect } from 'react'
import './App.css'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Footer from './components/Footer'

function App() {
  const [scrolled, setScrolled] = useState(false)

  // This logic detects if the page is scrolled
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) { // After scrolling 50px
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* This container is now sticky and changes color */}
      <motion.div
        className={`navbar-container ${scrolled ? "scrolled" : "top"}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Navbar />
      </motion.div>

      <Hero />
      <Section1 />
      <Section2 />
      <Footer />
    </>
  )
}

export default App