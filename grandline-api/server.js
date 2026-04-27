const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Para mabasa ang JSON bodies mula sa React frontend

// --- MYSQL CONNECTION SETUP ---
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '', // Default sa XAMPP
    database: process.env.DB_NAME || 'grandline_db'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected sa MySQL ng XAMPP!');
});

// --- API ROUTES ---

// 1. Test Route
app.get('/', (req, res) => {
    res.send('Grandline API is Running...');
});

// 2. Login Route (FIXED LOGIC)
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    // DEBUG: Makikita mo ito sa terminal mo kung ano ang sinusubukan i-login
    console.log("Login attempt for:", email);

    // Query para i-check ang email at password sa users table
    // Siguraduhin na 'email' ang column name sa DB mo, hindi 'gmail'
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, result) => {
        if (err) {
            console.error("Login SQL Error:", err.message);
            return res.status(500).json({ success: false, error: err.message });
        }
        
        if (result.length > 0) {
            console.log("User found! Login successful.");
            // Security: Tanggalin ang password bago i-send ang user object
            const { password, ...userWithoutPassword } = result[0];
            res.json({ success: true, user: userWithoutPassword });
        } else {
            console.log("Invalid credentials for:", email);
            res.status(401).json({ success: false, message: "Invalid Email or Password" });
        }
    });
});

// 3. Registration Route (STRICT LOGIC - NO CHANGES TO FIELDS)
app.post('/api/register', (req, res) => {
    const { 
        firstName, 
        middleName, 
        lastName, 
        extension,
        gender, 
        civilStatus, 
        srn, 
        nationality,
        birthDate, 
        birthPlace, 
        address, 
        email,
        phone, 
        username, 
        password 
    } = req.body;

    // Nilagay sa 'user' ang default role
    const sql = `INSERT INTO users 
    (firstName, middleName, lastName, extension, gender, civilStatus, srn, nationality, birthDate, birthPlace, address, email, phone, username, password, role) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'user')`;

    const values = [
        firstName, 
        middleName, 
        lastName, 
        extension,
        gender, 
        civilStatus, 
        srn, 
        nationality,
        birthDate, 
        birthPlace, 
        address, 
        email,
        phone, 
        username, 
        password
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("SQL Registration Error:", err.message);
            return res.status(500).json({ 
                success: false, 
                message: "Registration failed: " + err.message 
            });
        }
        console.log("New user registered with ID:", result.insertId);
        res.json({ 
            success: true, 
            message: "User registered successfully!", 
            id: result.insertId 
        });
    });
});

// 4. Get All Courses Route
app.get('/api/courses', (req, res) => {
    const sql = "SELECT * FROM courses";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
});

// 5. Get User Profile
app.get('/api/user/:id', (req, res) => {
    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length > 0) {
            const { password, ...user } = result[0];
            res.json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    });
});

// --- PORT CONFIG ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running sa port ${PORT}`);
});