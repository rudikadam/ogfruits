import React, { useState } from 'react';
import { motion } from 'framer-motion';
import API_URL from '../apiConfig';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      alert(data);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      alert("Error sending message. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="page"
    >
      <div className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have questions about our organic fruits? We'd love to hear from you!</p>
          <div className="info-item">
            <span>📍</span>
            <p>Address: AB Rd, Indrapuri Colony, Bhanwar Kuwa, Indore, Madhya Pradesh 452001</p>
          </div>
          <div className="info-item">
            <span>📞</span>
            <p>+91 9098948859</p>
          </div>
          <div className="info-item">
            <span>✉️</span>
            <p>rudikadam22@gmail.com</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />
          <motion.button
            type="submit"
            className="send-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default Contact;
