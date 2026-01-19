const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional for now to keep simple as requested
    }
}, { timestamps: true });

module.exports = mongoose.model('Note', NoteSchema);
