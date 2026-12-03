require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');
const expensesRouter = require('./routes/expenses');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

app.locals.db = db;
app.use('/api/expenses', expensesRouter);

app.get('/getincome/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'SELECT * FROM Incomes WHERE incomeID = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({ "message": "Error fetching income" });
        } else {
            return res.json(result[0]);
        }
    });
});

app.post('/editincome/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'UPDATE Incomes SET incomeAmount = ? WHERE incomeID = ?';
    const values = [req.body.incomeAmount, id];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({ "message": "Error updating income" });
        } else {
            return res.json(result[0]);
        }
    });
});

app.listen(port, () => {
    console.log(`Expense service is running on port ${port}`);
});