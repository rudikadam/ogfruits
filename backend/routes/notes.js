const router = require('express').Router();
const Note = require('../models/Note');

// GET ALL NOTES
router.get('/', async (req, res) => {
    try {
        const notes = await Note.find().populate('user', 'username');
        res.status(200).json(notes);
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET NOTES BY USER
router.get('/user/:userId', async (req, res) => {
    try {
        const notes = await Note.find({ user: req.params.userId });
        res.status(200).json(notes);
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET SINGLE NOTE
router.get('/:id', async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json('Note not found');
        res.status(200).json(note);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ADD NOTE
router.post('/', async (req, res) => {
    try {
        const newNote = new Note(req.body);
        const savedNote = await newNote.save();
        res.status(200).json(savedNote);
    } catch (err) {
        res.status(500).json(err);
    }
});

// UPDATE NOTE
router.put('/:id', async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.status(200).json(updatedNote);
    } catch (err) {
        res.status(500).json(err);
    }
});

// DELETE NOTE
router.delete('/:id', async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.status(200).json('Note has been deleted...');
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
