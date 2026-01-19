import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const OrderSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const orderData = location.state?.order;

    if (!orderData) {
        return (
            <div className="page" style={{ textAlign: 'center', padding: '50px' }}>
                <h2>No order details found.</h2>
                <button onClick={() => navigate('/')}>Go Home</button>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="page"
        >
            <div style={{
                maxWidth: '600px',
                margin: '40px auto',
                padding: '40px',
                backgroundColor: 'white',
                borderRadius: '20px',
                boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
                textAlign: 'center'
            }}>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10, delay: 0.2 }}
                    style={{ fontSize: '5rem', marginBottom: '20px' }}
                >
                    🎉
                </motion.div>

                <h1 style={{ color: '#2e7d32', marginBottom: '10px' }}>Order successful!</h1>
                <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>
                    Thank you for choosing OGFruits. Your organic goodness is on its way!
                </p>

                <div style={{
                    textAlign: 'left',
                    backgroundColor: '#f9f9f9',
                    padding: '25px',
                    borderRadius: '15px',
                    marginBottom: '30px',
                    border: '1px solid #eee'
                }}>
                    <h3 style={{ borderBottom: '2px solid #e8f5e9', paddingBottom: '10px', marginBottom: '15px', color: '#333' }}>
                        Receipt Details
                    </h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span style={{ color: '#666' }}>Order Date:</span>
                        <span style={{ fontWeight: '600' }}>{new Date(orderData.date).toLocaleDateString()}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span style={{ color: '#666' }}>Customer:</span>
                        <span style={{ fontWeight: '600' }}>{orderData.customer.name}</span>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <span style={{ color: '#666', display: 'block', marginBottom: '8px' }}>Items:</span>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {orderData.items.map((item, idx) => (
                                <li key={idx} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '5px 0',
                                    fontSize: '0.95rem'
                                }}>
                                    <span>• {item.name}</span>
                                    <span>₹{item.price.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '15px',
                        paddingTop: '15px',
                        borderTop: '2px dashed #ddd'
                    }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total Paid:</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                            ₹{orderData.total.toFixed(2)}
                        </span>
                    </div>
                </div>

                <div style={{ marginBottom: '30px' }}>
                    <p style={{ fontStyle: 'italic', color: '#4CAF50', fontWeight: '500' }}>
                        "Healthy choice! Visit us again for more sunrise-picked delights."
                    </p>
                </div>

                {/* QR Code Payment Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        marginTop: '30px',
                        padding: '20px',
                        border: '2px dashed #4CAF50',
                        borderRadius: '15px',
                        backgroundColor: '#f1f8e9'
                    }}
                >
                    <h3 style={{ color: '#2e7d32', marginBottom: '15px' }}>Complete Your Payment</h3>
                    <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '15px' }}>
                        Scan the Google Pay QR code below to pay the total amount of <strong>₹{orderData.total.toFixed(2)}</strong>
                    </p>
                    <div style={{
                        width: '200px',
                        height: '200px',
                        margin: '0 auto',
                        backgroundColor: 'white',
                        padding: '10px',
                        borderRadius: '10px',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                    }}>
                        <img
                            src="/img/qr-payment.jpg"
                            alt="Payment QR Code"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                    </div>
                    <p style={{ marginTop: '15px', fontSize: '0.8rem', color: '#888' }}>
                        Please include your Order ID or Name in the payment remarks.
                    </p>
                </motion.div>


                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/')}
                        className="primary-btn"
                        style={{ padding: '12px 30px' }}
                    >
                        Back to Home
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/products')}
                        className="secondary-btn"
                        style={{ padding: '12px 30px', color: '#2e7d32', borderColor: '#2e7d32' }}
                    >
                        Buy More
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default OrderSuccess;
