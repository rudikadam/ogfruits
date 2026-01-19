import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API_URL from '../apiConfig';

const Products = () => {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setFruits(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const seedDatabase = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/products/seed`, { method: 'POST' });
      if (response.ok) {
        const data = await response.json();
        setFruits(data);
        alert('Database seeded successfully!');
      } else {
        alert('Failed to seed database');
      }
    } catch (err) {
      alert('Error seeding database: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (fruit) => {
    const newCart = [...cart, fruit];
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    alert(`${fruit.name} added to cart!`);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    alert('Item removed from cart!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="page"
    >
      <h1>Our Fruits</h1>

      {loading && <p>Loading fresh fruits...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && fruits.length === 0 && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <p>No fruits found in database.</p>
          <button onClick={seedDatabase} style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}>Seed Database</button>
        </div>
      )}

      <div className="products-list">
        {fruits.map((fruit) => (
          <motion.div
            key={fruit._id || fruit.id}
            className="product-item"
            whileHover={{ scale: 1.05 }}
          >
            <img src={fruit.image} alt={fruit.name} className="fruit-image" />
            <h3>{fruit.name}</h3>
            <p>₹{(fruit.price || 0).toFixed(2)}</p>
            <motion.button
              onClick={() => addToCart(fruit)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Add to Cart
            </motion.button>
          </motion.div>
        ))}
      </div>
      {cart.length > 0 && (
        <div>
          <h2>Your Cart</h2>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{(item.price || 0).toFixed(2)}
                <button onClick={() => removeFromCart(item._id || item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <motion.button
            onClick={() => window.location.href = '/billing'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="checkout-btn"
          >
            Proceed to Checkout
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default Products;
