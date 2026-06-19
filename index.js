// Filename- index.js

const express = require("express");
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const app = express();

// Required middleware to parse incoming JSON payloads in request bodies (used in /signup)
app.use(express.json());

// 1. Connect to local MongoDB Database
mongoose.connect('mongodb://localhost:27017/auth_db')
    .then(() => console.log("Connected to MongoDB successfully!"))
    .catch(err => console.error("MongoDB connection error:", err));

// 2. Define the User Schema and Model
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true } // Stores the secure bcrypt hash string
});
const User = mongoose.model('User', userSchema);

// 3. Dynamic Registration / Sign-Up Route
// (Placed ABOVE the authentication middleware so new users can access it openly)
app.post('/signup', async (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required!" });
    }

    try {
        // Check if the username is already taken in the database
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ error: "Username is already taken!" });
        }

        // Hash the new password securely before saving (10 salt rounds)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save the new user document into MongoDB
        await User.create({ username, password: hashedPassword });

        res.status(201).json({ message: `🎉 User '${username}' registered successfully!` });
    } catch (err) {
        next(err);
    }
});

// 4. Fully Dynamic Authentication Middleware
async function authentication(req, res, next) {
    const authheader = req.headers.authorization;

    if (!authheader) {
        let err = new Error('You are not authenticated!');
        res.setHeader('WWW-Authenticate', 'Basic');
        err.status = 401;
        return next(err);
    }

    // Parse and decode the Base64 header token
    const auth = Buffer.from(authheader.split(' ')[1], 'base64').toString().split(':');
    const inputUser = auth[0];
    const inputPass = auth[1];

    try {
        // Look up the incoming username dynamically inside MongoDB
        const foundUser = await User.findOne({ username: inputUser });

        // Securely compare the raw input password against the stored database hash string
        if (foundUser && await bcrypt.compare(inputPass, foundUser.password)) {
            // Authorized! Proceed to serve the requested static assets
            return next();
        } else {
            // Either the user doesn't exist or the password comparison failed
            let err = new Error('You are not authenticated!');
            res.setHeader('WWW-Authenticate', 'Basic');
            err.status = 401;
            return next(err);
        }
    } catch (dbError) {
        // Catch any accidental runtime database connection errors gracefully
        return next(dbError);
    }
}

// 5. Execution Pipeline Order
app.use(authentication);
app.use(express.static(path.join(__dirname, 'public')));

// 6. Server Activation
app.listen(3000, () => {
    console.log("Server is Running on port 3000");
});