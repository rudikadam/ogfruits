import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100vh',
                backgroundColor: '#1b5e20',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                color: 'white'
            }}
        >
            <div className="loader-content" style={{ textAlign: 'center' }}>
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                        scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                    style={{
                        width: '120px',
                        height: '120px',
                        marginBottom: '30px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                >
                    <img
                        src="/img/logo.jpg"
                        alt="OGFruits Logo"
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            boxShadow: '0 0 30px rgba(255,255,255,0.3)'
                        }}
                    />
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{ fontSize: '2rem', fontWeight: 'bold', letterSpacing: '2px' }}
                >
                    OGFRUITS
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ delay: 1 }}
                    style={{ marginTop: '10px', fontSize: '1rem' }}
                >
                    Harvesting your fresh basket...
                </motion.p>

                <div style={{
                    marginTop: '20px',
                    width: '200px',
                    height: '4px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    margin: '20px auto'
                }}>
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        style={{
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, #4CAF50, transparent)'
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
