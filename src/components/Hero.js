import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import profileImg from '../assets/profile.png';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background Shapes */}
      <div className="hero-bg-elements">
        <motion.div
          className="floating-shape shape-1"
          animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="floating-shape shape-2"
          animate={{ y: [0, 30, 0], rotate: [0, -180, -360] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="floating-shape shape-3"
          animate={{ x: [0, 20, 0], y: [0, -30, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="hero-container">
        {/* Left Content */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="badge-icon">👋</span>
            <span>Welcome to my portfolio</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I'm <span className="gradient-text">Shyara Dharm</span>
          </motion.h1>

          <motion.h2 className="hero-subtitle" variants={itemVariants}>
            <span className="highlight">Web Developer</span> &{' '}
            <span className="highlight">UI/UX Designer</span>
          </motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            Building modern, user-centered digital experiences with clean code,
            thoughtful design, and attention to detail.
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <button className="btn-primary">
              <span>View My Work</span>
            </button>
            <button className="btn-secondary">
              <span>Get in Touch</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="hero-image-container"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="image-glow"></div>

          <div className="image-wrapper">
            <div className="profile-image">
              <img
                src={profileImg}
                alt="Shyara Dharm"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'inherit',
                }}
              />
            </div>
            <div className="image-shadow"></div>
          </div>

          <motion.div
            className="decoration-circle circle-1"
            animate={{ scale: [0.5, 0.8, 0.5], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="decoration-circle circle-2"
            animate={{ scale: [0.6, 0.7, 0.6], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
