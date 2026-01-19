import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import API_URL from '../apiConfig';

const AdminDashboard = () => {
  const { logout } = useContext(AuthContext);
  const [stats, setStats] = useState({ products: 0 });
  const [allNotes, setAllNotes] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '' });
  const [activeTab, setActiveTab] = useState('notes'); // 'notes' or 'products'

  const fetchData = async () => {
    try {
      const prodRes = await fetch(`${API_URL}/api/products`);
      const prodData = await prodRes.json();

      const notesRes = await fetch(`${API_URL}/api/notes`);
      const notesData = await notesRes.json();

      setStats({ products: prodData.length });
      setAllProducts(prodData);
      setAllNotes(notesData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSeed = async () => {
    if (window.confirm('This will RESET all products to the default list. Continue?')) {
      await fetch(`${API_URL}/api/products/seed`, { method: 'POST' });
      fetchData();
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm('Delete this user note?')) {
      await fetch(`${API_URL}/api/notes/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await fetch(`${API_URL}/api/products/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (res.ok) {
        setNewProduct({ name: '', price: '', image: '' });
        fetchData();
        alert('Product added successfully!');
      }
    } catch (err) {
      alert('Failed to add product');
    }
  };

  const tabStyle = (tab) => ({
    padding: '12px 30px',
    cursor: 'pointer',
    backgroundColor: activeTab === tab ? '#4CAF50' : 'white',
    color: activeTab === tab ? 'white' : '#666',
    borderRadius: '30px',
    border: activeTab === tab ? 'none' : '1px solid #ddd',
    fontWeight: 'bold',
    transition: 'all 0.3s'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page"
      style={{ maxWidth: '1000px', margin: '0 auto' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Admin Panel</h1>
        <button onClick={logout} style={{ backgroundColor: '#f44336', borderRadius: '30px' }}>Logout</button>
      </div>

      <div className="stats-container" style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
        <div style={{ padding: '30px', backgroundColor: '#e8f5e9', borderRadius: '20px', flex: 1, textAlign: 'center' }}>
          <h3 style={{ color: '#2e7d32', margin: 0 }}>Active Inventory</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0', color: '#1b5e20' }}>{stats.products}</p>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Total items in shop</span>
        </div>
        <div style={{ padding: '30px', backgroundColor: '#fff3e0', borderRadius: '20px', flex: 1, textAlign: 'center' }}>
          <h3 style={{ color: '#e65100', margin: 0 }}>User Feedback</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0', color: '#bf360c' }}>{allNotes.length}</p>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Total notes received</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', justifyContent: 'center' }}>
        <button style={tabStyle('notes')} onClick={() => setActiveTab('notes')}>Manage Notes</button>
        <button style={tabStyle('products')} onClick={() => setActiveTab('products')}>Product Manager</button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'notes' ? (
          <motion.div
            key="notes"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="admin-section"
          >
            <h2>Community Notes</h2>
            <div style={{ display: 'grid', gap: '15px' }}>
              {allNotes.map((n) => (
                <div key={n._id} className="note-card" style={{
                  padding: '20px',
                  backgroundColor: 'white',
                  borderRadius: '15px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#2e7d32', marginBottom: '5px' }}>
                      {n.user?.username || 'Guest Customer'}
                    </div>
                    <p style={{ margin: 0, color: '#444' }}>{n.content}</p>
                  </div>
                  <button onClick={() => deleteNote(n._id)} style={{ backgroundColor: '#ff5252', padding: '8px 15px' }}>Delete</button>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="products"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="admin-section"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Inventory Management</h2>
              <button onClick={handleSeed} style={{ backgroundColor: '#ff9800' }}>Reset to Factory Seed</button>
            </div>

            {/* Add Product Form */}
            <form onSubmit={handleAddProduct} style={{
              backgroundColor: '#f1f8e9',
              padding: '25px',
              borderRadius: '20px',
              marginBottom: '30px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr auto',
              gap: '15px',
              alignItems: 'end'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.8rem' }}>Fruit Name</label>
                <input
                  type="text"
                  placeholder="e.g. Cherry"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.8rem' }}>Price (₹)</label>
                <input
                  type="number"
                  placeholder="150"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.8rem' }}>Image URL</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>
              <button type="submit" style={{ padding: '10px 25px' }}>Add Item</button>
            </form>

            {/* Products List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
              {allProducts.map((p) => (
                <div key={p._id} style={{
                  backgroundColor: 'white',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  textAlign: 'center'
                }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                  <div style={{ padding: '15px' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>{p.name}</h4>
                    <p style={{ color: '#2e7d32', fontWeight: 'bold' }}>₹{p.price}</p>
                    <button onClick={() => deleteProduct(p._id)} style={{ backgroundColor: '#ff5252', width: '100%', padding: '5px' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminDashboard;
