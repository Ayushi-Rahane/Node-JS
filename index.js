const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');  // it translets the json data into object


const app = express();
app.use(bodyParser.json());

// Create a connection to the database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'imastronaut',
    database: 'hostelcart'
});

// Connect to the database
db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('MySQL Connected...');
});

// Create a new user
app.post('/add-user', (req, res) => {
    const { name, email, password, phone, hostel, college, gender } = req.body;
    const sql = 'INSERT INTO users (name, email, password, phone, hostel, college, gender) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [name, email, password, phone, hostel, college, gender], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send('User added successfully', res.statusCode = 200);
    });
});

// Get all users
app.get('/get-users', (req, res) => {
    const sql = 'SELECT * FROM users';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(results);
    });
}); 

// UPDATE operation - Update user by ID
app.put("/update-user/:id", (req, res) => {

    const { id } = req.params;   // take id from URL
    const { name, email, password, phone, hostel, college, gender } = req.body; // take updated fields from body

    const sql = `
        UPDATE users 
        SET name = ?, email = ?, password = ?, phone = ?, hostel = ?, college = ?, gender = ? 
        WHERE id = ?
    `;

    db.query(sql, [name, email, password, phone, hostel, college, gender, id], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (result.affectedRows === 0) {
            return res.status(404).send("User not found");
        }
        res.send("User updated successfully");
    });
});

// DELETE operation - Delete user by ID
app.delete("/delete-user/:id", (req, res) => {
    const { id } = req.params; // take id from URL

    const sql = "DELETE FROM users WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (result.affectedRows === 0) {
            return res.status(404).send("User not found");
        }
        res.send("User deleted successfully");
    });
});

// 🚀 Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});