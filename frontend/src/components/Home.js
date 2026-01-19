import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="page home-page"
    >
      {/* Hero Section */}
      <section className="hero-section-new">
        <div className="hero-overlay">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hero-content-box"
          >
            <span className="hero-badge">Purely Organic • Farm Fresh</span>
            <h1>Nature's Candy, <br /> Delivered to Your <span className="highlight">Door</span></h1>
            <p>Experience the burst of real flavor with OGFruits. We bridge the gap between organic farms and your table, ensuring nutrients stay intact.</p>
            <div className="hero-actions">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/products'}
                className="primary-btn"
              >
                Start Shopping
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => window.location.href = '/about'}
                className="secondary-btn"
              >
                Our Journey
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Benefits */}
      <section className="benefits-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <h2>Standard of <span className="highlight">Excellence</span></h2>
          <p>We pride ourselves on 3 core pillars of organic farming.</p>
        </motion.div>

        <div className="features-grid-new">
          {[
            { icon: "🌱", title: "Truly Organic", desc: "Sourced from soil that hasn't seen chemicals in a decade." },
            { icon: "🕙", title: "Sunrise Picked", desc: "Harvested at dawn and shipped before noon for maximum vitality." },
            { icon: "♻️", title: "Zero Waste", desc: "Our packaging returns to the earth as natural compost." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="benefit-card"
            >
              <div className="benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Seasonal Story Section */}
      <section className="seasonal-preview">
        <div className="seasonal-image">
          <img src="/img/orange.jpg" alt="Seasonal Harvest" />
        </div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="seasonal-text"
        >
          <h2 style={{ color: '#2e7d32' }}>The January <span className="highlight">Prime</span></h2>
          <p>
            This month, our Oranges and Apples are at their solar peak.
            Infused with natural sugars and packed with immune-boosting Vitamin C,
            they are the perfect winter protection for your family.
          </p>
          <ul className="check-list">
            <li>✅ Lab-tested for Purity</li>
            <li>✅ No Artificial Wax or Coating</li>
            <li>✅ 100% Non-GMO Seeds</li>
          </ul>
          <motion.button
            whileHover={{ x: 10 }}
            onClick={() => window.location.href = '/products'}
            className="text-btn"
          >
            Shop Seasonal Items →
          </motion.button>
        </motion.div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <div className="section-title">
          <h2>Simple <span className="highlight">3-Step</span> Process</h2>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-num">01</div>
            <h4>Pick Your Box</h4>
            <p>Select from curated seasonal boxes or build your own from our pantry.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-num">02</div>
            <h4>Farm Harvest</h4>
            <p>Our farmers harvest your specific order on the day of delivery.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-num">03</div>
            <h4>Cold Delivery</h4>
            <p>Delivered in temperature-controlled bags to keep the snap in every bite.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-cta">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="newsletter-box"
        >
          <h2>Join the <span className="highlight">Wellness</span> Club</h2>
          <p>Get 10% off your first organic basket and weekly fruit health tips.</p>
          <div className="cta-input-group">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default Home;
