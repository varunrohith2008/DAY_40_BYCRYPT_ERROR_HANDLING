const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Registration Endpoint
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log('Received registration attempt:', { name, email, passwordLength: password?.length });

        // Basic validation
        if (!name || !email || !password) {
            return res.status(400).json({ msg: 'Please enter all fields' });
        }

        // Hash password
        // The salt rounds determines the computational cost of hashing (default is 10)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        console.log(`Successfully hashed password for ${email}`);
        console.log(`Hashed Result: ${hashedPassword}`);

        // Typically, we would save to a database here (e.g., MongoDB with Mongoose)
        // For this task, we will just return the hashed password to verify it's working
        res.status(201).json({
            msg: 'User registration simulated successfully',
            user: {
                name,
                email,
                hashedPassword
            }
        });
    } catch (err) {
        console.error('Error in registration:', err);
        res.status(500).json({ msg: 'Server error while hashing password' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend server started on http://localhost:${PORT}`);
});
