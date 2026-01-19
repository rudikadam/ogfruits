import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './AuthContext';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Products from './components/Products';
import AdminDashboard from './components/AdminDashboard';
import NoteBox from './components/NoteBox';
import Login from './components/Login';
import Billing from './components/Billing';
import OrderSuccess from './components/OrderSuccess';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const Navigation = () => {
  const { isAuthenticated, currentUser, logout } = useContext(AuthContext);
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="navbar"
    >
      <motion.div
        className="logo-container"
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
        whileHover={{ scale: 1.05 }}
      >
        <motion.img
          src="/img/logo.jpg"
          alt="OGFruits Logo"
          style={{ height: '50px', borderRadius: '50%' }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="brand-logo-text"
        >
          OGFruits
        </motion.span>
      </motion.div>
      <div className="nav-links">
        {['/', '/products', '/about', '/services', '/contact', '/notebox'].map((path) => (
          <motion.div key={path} whileHover={{ y: -3, scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link to={path}>
              {path === '/' ? 'Home' : path.substring(1).charAt(0).toUpperCase() + path.substring(2)}
            </Link>
          </motion.div>
        ))}
        {currentUser?.isAdmin && (
          <motion.div whileHover={{ y: -3, scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link to="/admin" style={{ color: '#FFD700', fontWeight: 'bold' }}>🛡️ Admin</Link>
          </motion.div>
        )}
      </div>
      <div className="auth-buttons">
        {isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '15px' }}
          >
            <span style={{
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: '500',
              backgroundColor: 'rgba(0,0,0,0.2)',
              padding: '5px 12px',
              borderRadius: '15px'
            }}>
              {currentUser?.isAdmin ? '🛡️ Admin' : '👤 User'}: {currentUser?.username}
            </span>
            <button onClick={logout} className="logout-btn">Logout</button>
          </motion.div>
        ) : (
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Link to="/login" className="login-link">Login</Link>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

function App() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <Router>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="App"
          >
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/notebox" element={<NoteBox />} />
              <Route path="/login" element={<Login />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            </Routes>
            <Footer />
          </motion.div>
        </Router>
      )}
    </AuthProvider>
  );
}

export default App;
