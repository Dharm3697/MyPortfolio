import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaPlus } from 'react-icons/fa';
import './Projects.css';

import project1 from '../assets/Project-1.jpeg';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const projects = [
    {
      title: 'Expanse Tracker',
      description:
        'A brief description of your amazing project. What technologies were used and what problem does it solve.',
      tags: ['React', 'CSS', 'API'],
      image: project1
    },
    {
      title: 'Project Title 2',
      description:
        'A brief description of your amazing project. What technologies were used and what problem does it solve.',
      tags: ['JavaScript', 'Node.js', 'MongoDB'],
      image: null
    },
    {
      title: 'Project Title 3',
      description:
        'A brief description of your amazing project. What technologies were used and what problem does it solve.',
      tags: ['React', 'Express', 'Figma'],
      image: null
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A showcase of my recent work and creative experiments
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card glass"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-image">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />
                ) : (
                  <div className="image-placeholder">
                    <FaPlus className="placeholder-icon" />
                    <p>Project Image</p>
                  </div>
                )}

                <div className="project-overlay">
                  <motion.button
                    className="project-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaGithub />
                  </motion.button>
                  <motion.button
                    className="project-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaExternalLinkAlt />
                  </motion.button>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-glow"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="parallax-element element-1"
          style={{ y: inView ? [0, -50] : 0 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.div
          className="parallax-element element-2"
          style={{ y: inView ? [0, 50] : 0 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
        />
      </motion.div>
    </section>
  );
};

export default Projects;
