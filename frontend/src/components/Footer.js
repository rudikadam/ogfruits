import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/notebox">NoteBox</Link>
                </div>
                <div className="footer-info">
                    <p>&copy; 2026 OG-Fruits. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
