import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaPalette, FaRocket, FaLightbulb } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const highlights = [
    {
      icon: <FaCode />,
      title: 'Clean Code',
      description: 'Writing maintainable and efficient code'
    },
    {
      icon: <FaPalette />,
      title: 'Modern Design',
      description: 'Creating beautiful user interfaces'
    },
    {
      icon: <FaRocket />,
      title: 'Performance',
      description: 'Optimized for speed and efficiency'
    },
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      description: 'Always learning new technologies'
    }
  ];

  return (
    <section id="about" className="about-section" ref={ref}>
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Get to know more about who I am and what I do
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div className="about-text" variants={itemVariants}>
            <div className="glass about-card">
              <div className="about-icon-wrapper">
                <div className="about-main-icon">
                  <FaCode />
                </div>
              </div>
              
              <p className="about-description">
                I am <span className="highlight-text">Shyara Dharm</span>, a <span className="highlight-text">Web Developer</span> and <span className="highlight-text">UI/UX Designer</span>, I loves building <span className="highlight-text">intuitive digital experiences</span> with clean code, modern interfaces, and thoughtful detail.
              </p>

              <p className="about-description">
                My journey in web development started with a curiosity about how things work on the internet. Today, I specialize in creating <span className="highlight-text">responsive web applications</span> that not only look great but also provide seamless user experiences across all devices.
              </p>

              <p className="about-description">
                I believe in the power of <span className="highlight-text">user-centered design</span> and always strive to create digital products that make a difference. Every project is an opportunity to learn, grow, and push the boundaries of what's possible on the web.
              </p>

              {/* <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-number">21</div>
                  <div className="stat-label">Years Old</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">3+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Projects Completed</div>
                </div>
              </div> */}
            </div>
          </motion.div>

          <motion.div className="about-highlights" variants={itemVariants}>
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                className="highlight-card glass"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="highlight-icon">{item.icon}</div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-description">{item.description}</p>
                <div className="highlight-glow"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="about-decoration decoration-1"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="about-decoration decoration-2"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </motion.div>
    </section>
  );
};

export default About;
