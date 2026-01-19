const router = require('express').Router();
const User = require('../models/User');

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const newUser = new User({
            username: req.body.username,
            password: req.body.password,
            email: req.body.email
        });
        const user = await newUser.save();
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json(err);
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ username: req.body.username });
        if (!user) {
            return res.status(404).json("User not found");
        }

        // Simple password check (In production, use bcrypt!)
        if (user.password !== req.body.password) {
            return res.status(400).json("Wrong password");
        }

        const { password, ...others } = user._doc;
        res.status(200).json(others);
    } catch (err) {
        res.status(500).json(err);
    }
});

// SEED ADMIN (Helper)
router.post('/seed-admin', async (req, res) => {
    try {
        const adminExists = await User.findOne({ username: 'admin' });
        if (adminExists) return res.status(200).json("Admin already exists");

        const newAdmin = new User({
            username: 'admin',
            password: 'adminpassword', // Remind user to change this
            email: 'admin@ogfruits.com',
            isAdmin: true
        });
        await newAdmin.save();
        res.status(200).json("Admin user created: admin / adminpassword");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
