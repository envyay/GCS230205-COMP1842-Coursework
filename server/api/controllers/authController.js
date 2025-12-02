const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

exports.signup = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'Email already exists' });
        }

        user = new User({ email, password });
        await user.save();

        res.status(201).json({ msg: 'Registration successful. Please log in..' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid login information' });
        }

        const isMatch = await user.comparePassword(password); 
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid login information' });
        }

        res.json({ msg: 'Login successful!' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};