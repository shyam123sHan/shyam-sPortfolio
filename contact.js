const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    db.query(
        'INSERT INTO contacts (name,email,phone,subject,message) VALUES (?,?,?,?,?)',
        [name,email,phone,subject,message],
        (err, result) => {
            if(err) res.status(500).json(err);
            else res.json({ message: 'Message sent successfully!' });
        }
    );
});

module.exports = router;
