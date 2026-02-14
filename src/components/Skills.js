import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs,
  FaFigma 
} from 'react-icons/fa';
import { SiMongodb, SiExpress } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const skills = [
    {
      name: 'HTML5',
      icon: <FaHtml5 />,
      color: '#E34F26',
      level: 95
    },
    {
      name: 'CSS3',
      icon: <FaCss3Alt />,
      color: '#1572B6',
      level: 92
    },
    {
      name: 'JavaScript',
      icon: <FaJs />,
      color: '#F7DF1E',
      level: 90
    },
    {
      name: 'React',
      icon: <FaReact />,
      color: '#61DAFB',
      level: 88
    },
    {
      name: 'Node.js',
      icon: <FaNodeJs />,
      color: '#339933',
      level: 85
    },
    {
      name: 'Express',
      icon: <SiExpress />,
      color: '#000000',
      level: 82
    },
    {
      name: 'MongoDB',
      icon: <SiMongodb />,
      color: '#47A248',
      level: 80
    },
    {
      name: 'Figma',
      icon: <FaFigma />,
      color: '#F24E1E',
      level: 87
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            The tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card glass"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className="skill-icon-wrapper">
                <motion.div
                  className="skill-icon"
                  style={{ color: skill.color }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {skill.icon}
                </motion.div>
                <div 
                  className="skill-icon-glow"
                  style={{ 
                    background: `radial-gradient(circle, ${skill.color}40 0%, transparent 70%)`
                  }}
                ></div>
              </div>

              <h3 className="skill-name">{skill.name}</h3>

              <div className="skill-level-container">
                <div className="skill-level-bg">
                  <motion.div
                    className="skill-level-fill"
                    style={{ 
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`
                    }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  >
                    <div className="skill-level-shimmer"></div>
                  </motion.div>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </div>

              <motion.div
                className="skill-hover-effect"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div 
                  className="skill-gradient-border"
                  style={{
                    background: `linear-gradient(135deg, ${skill.color}80, transparent)`
                  }}
                ></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div 
          className="skills-footer glass"
          variants={itemVariants}
        >
          <div className="footer-content">
            <div className="footer-icon">💡</div>
            <p className="footer-text">
              Always learning and exploring new technologies to stay at the cutting edge of web development
            </p>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="skills-decorations">
          <motion.div
            className="skills-decoration decoration-1"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="skills-decoration decoration-2"
            animate={{
              y: [0, 20, 0],
              rotate: [360, 180, 0]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
