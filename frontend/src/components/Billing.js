import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

const Billing = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });
  const [cart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to place an order.');
      navigate('/login');
      return;
    }
    // Save order and customer
    const order = { customer, items: cart, total, date: new Date().toISOString() };
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    if (!customers.find(c => c.email === customer.email)) {
      customers.push(customer);
      localStorage.setItem('customers', JSON.stringify(customers));
    }

    localStorage.removeItem('cart');
    navigate('/order-success', { state: { order } });
  };

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="page"
      >
        <h1>Billing</h1>
        <p>Your cart is empty. <a href="/products">Go back to products</a></p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="page"
    >
      <h1>Checkout</h1>
      <div className="billing-container">
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.name} - ₹{item.price.toFixed(2)}</li>
            ))}
          </ul>
          <p><strong>Total: ₹{total.toFixed(2)}</strong></p>
        </div>
        <form onSubmit={handleSubmit} className="customer-form">
          <h2>Customer Details</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={customer.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={customer.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={customer.address}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={customer.phone}
            onChange={handleChange}
            required
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Place Order
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default Billing;
