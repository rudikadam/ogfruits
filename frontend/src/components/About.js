import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="page"
    >
      <div className="about-content">
        <section className="about-hero">
          <h1>Preserving Nature's Finest</h1>
          <p className="subtitle">Rooted in Organic Excellence since 2010</p>
        </section>

        <section className="about-story">
          <h2>Our Story</h2>
          <p>
            OGFruits (Organic Green Fruits) started as a small family orchard with a simple dream:
            to bring the unmatched flavor of tree-ripened, chemical-free fruit to city dwellers.
            We noticed that most store-bought fruits were picked green and lacked the vital nutrients
            and taste that only nature can provide.
          </p>
          <p>
            Today, we partner with over 50 local certified organic farmers to ensure that every
            Apple, Banana, and Grape in your basket represents the pinnacle of purity and health.
          </p>
        </section>

        <div className="values-grid">
          <div className="value-card">
            <span className="value-icon">🌱</span>
            <h3>100% Organic</h3>
            <p>No synthetic pesticides or fertilizers, ever. Just pure, soil-to-table goodness.</p>
          </div>
          <div className="value-card">
            <span className="value-icon">🚜</span>
            <h3>Local First</h3>
            <p>We support local farmers, reducing carbon footprints and ensuring maximum freshness.</p>
          </div>
          <div className="value-card">
            <span className="value-icon">📦</span>
            <h3>Eco-Packaging</h3>
            <p>Our boxes are 100% biodegradable. We care for the earth as much as we care for you.</p>
          </div>
        </div>

        <section className="fruit-details">
          <h2>Why Organic Fruits Matter?</h2>
          <div className="details-list">
            <div className="detail-item">
              <h4>Higher Nutrient Density</h4>
              <p>Studies show organic fruits often contain higher levels of Vitamin C, Iron, and Magnesium.</p>
            </div>
            <div className="detail-item">
              <h4>No Chemical Residu</h4>
              <p>Protect your family from harmful pesticides commonly found in conventional farming.</p>
            </div>
            <div className="detail-item">
              <h4>Authentic Flavor</h4>
              <p>Experience the real, intense taste of fruits that have been allowed to ripen naturally in the sun.</p>
            </div>
          </div>
        </section>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cta-button"
          onClick={() => window.location.href = '/products'}
          style={{ marginTop: '2rem' }}
        >
          Explore Our Harvest
        </motion.button>
      </div>
    </motion.div>
  );
};

export default About;
