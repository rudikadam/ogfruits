import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../AuthContext';
import API_URL from '../apiConfig';

const NoteBox = () => {
  const [note, setNote] = useState('');
  const [userNotes, setUserNotes] = useState([]);
  const { currentUser } = React.useContext(AuthContext);

  const fetchUserNotes = async () => {
    if (!currentUser?._id) return;
    try {
      const response = await fetch(`${API_URL}/api/notes/user/${currentUser._id}`);
      const data = await response.json();
      setUserNotes(data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  React.useEffect(() => {
    fetchUserNotes();
  }, [currentUser]);

  const saveNote = async () => {
    if (!note.trim()) return;
    try {
      const response = await fetch(`${API_URL}/api/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: note, user: currentUser?._id })
      });
      if (response.ok) {
        setNote('');
        fetchUserNotes();
        alert('Note saved to database!');
      }
    } catch (err) {
      alert('Error saving note.');
    }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`${API_URL}/api/notes/${id}`, { method: 'DELETE' });
      fetchUserNotes();
    } catch (err) {
      alert('Error deleting note.');
    }
  };

  const sendToEmail = async () => {
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: currentUser?.username || 'User',
          email: 'notebox@ogfruits.com',
          message: `Personal Note:\n\n${note}`
        })
      });
      const data = await response.json();
      alert(data);
    } catch (err) {
      alert('Error sending note to email.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="page"
    >
      <h1>Note Box</h1>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes here..."
        rows="10"
        cols="50"
      />
      <motion.button
        onClick={saveNote}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        Save Note
      </motion.button>
      <motion.button
        onClick={sendToEmail}
        style={{ backgroundColor: '#2196F3', marginLeft: '10px' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        Send to Email
      </motion.button>

      <div className="notes-display" style={{ marginTop: '30px' }}>
        <h2>My Saved Notes</h2>
        {userNotes.length === 0 ? (
          <p>No notes saved yet.</p>
        ) : (
          <div className="notes-list" style={{ display: 'grid', gap: '15px' }}>
            {userNotes.map((n) => (
              <div key={n._id} className="note-card" style={{
                padding: '15px',
                backgroundColor: '#fff9c4',
                borderRadius: '8px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <p style={{ margin: 0, flex: 1 }}>{n.content}</p>
                <button
                  onClick={() => deleteNote(n._id)}
                  style={{ backgroundColor: '#ff5252', padding: '5px 10px', fontSize: '0.8rem' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default NoteBox;
