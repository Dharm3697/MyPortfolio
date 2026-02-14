import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaEnvelope, 
  FaUser, 
  FaCommentAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaDribbble
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here
    alert('Form submitted! (Add your submission logic)');
  };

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

  const socialLinks = [
    { icon: <FaGithub />, name: 'GitHub', url: '#', color: '#333' },
    { icon: <FaLinkedin />, name: 'LinkedIn', url: '#', color: '#0077B5' },
    { icon: <FaTwitter />, name: 'Twitter', url: '#', color: '#1DA1F2' },
    { icon: <FaDribbble />, name: 'Dribbble', url: '#', color: '#EA4C89' }
  ];

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <motion.div
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div className="contact-form-wrapper" variants={itemVariants}>
            <form className="contact-form glass" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  <FaUser className="label-icon" />
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <FaEnvelope className="label-icon" />
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  <FaCommentAlt className="label-icon" />
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hi..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="btn-primary submit-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Send Message</span>
                <FaPaperPlane className="btn-icon" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div className="contact-info" variants={itemVariants}>
            <div className="info-card glass">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3 className="info-title">Email Me</h3>
              <p className="info-text">shyaradharm007@gmail.com</p>
              <p className="info-description">I'll respond within 24 hours</p>
            </div>

            <div className="social-links-container glass">
              <h3 className="social-title">Connect With Me</h3>
              <div className="social-links-grid">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ '--hover-color': link.color }}
                  >
                    <div className="social-icon" style={{ color: link.color }}>
                      {link.icon}
                    </div>
                    <span className="social-name">{link.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="availability-card glass">
              <div className="availability-indicator">
                <div className="status-dot"></div>
                <span>Available for freelance</span>
              </div>
              <p className="availability-text">
                Currently accepting new projects and collaborations
              </p>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="contact-decoration decoration-1"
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
          className="contact-decoration decoration-2"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </motion.div>
    </section>
  );
};

export default Contact;
