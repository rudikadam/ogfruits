const router = require('express').Router();
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    // Create a transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: email,
        to: process.env.RECEIVER_EMAIL,
        subject: `New Message from ${name} via OGFruits`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json("Email sent successfully!");
    } catch (err) {
        console.error("Email Error:", err);
        // Fallback for demo if credentials aren't set
        if (!process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_app_password_here') {
            return res.status(200).json("Message received (Email simulation)! To send real emails, please set EMAIL_PASS in .env");
        }
        res.status(500).json(err);
    }
});

module.exports = router;
