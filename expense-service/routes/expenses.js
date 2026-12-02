const express = require('express');

module.exports = (db) => {
    const router = express.Router();
    const selectExpenseColumns = "expenseID, expenseName, expenseAmount, DATE_FORMAT(expenseDate, '%m-%d-%Y') AS expenseDate, expenseCategory";

    router.get('/', (req, res) => {
        const sql = `SELECT ${selectExpenseColumns} FROM Expenses`;
        db.query(sql, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error fetching expenses' });
            }
            return res.json(result);
        });
    });

    router.post('/', (req, res) => {
        const values = [
            req.body.expenseName,
            req.body.expenseAmount,
            req.body.expenseDate,
            req.body.expenseCategory
        ];
        const sql = 'INSERT INTO Expenses (expenseName, expenseAmount, expenseDate, expenseCategory) VALUES (?, ?, ?, ?)';

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error adding expense' });
            }
            return res.status(201).json({ expenseID: result.insertId });
        });
    });

    router.get('/:month/:year', (req, res) => {
        const month = Number(req.params.month);
        const year = Number(req.params.year);

        if (!Number.isInteger(month) || month < 1 || month > 12 ||
            !Number.isInteger(year) || year < 1) {
            return res.status(400).json({ message: 'Invalid month or year' });
        }

        const sql = `SELECT ${selectExpenseColumns} FROM Expenses WHERE MONTH(expenseDate) = ? AND YEAR(expenseDate) = ?`;
        db.query(sql, [month, year], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error fetching expenses' });
            }
            return res.json(result);
        });
    });

    router.get('/:id', (req, res) => {
        const sql = `SELECT ${selectExpenseColumns} FROM Expenses WHERE expenseID = ?`;
        db.query(sql, [req.params.id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error fetching expense' });
            }
            if (result.length === 0) {
                return res.status(404).json({ message: 'Expense not found' });
            }
            return res.json(result[0]);
        });
    });

    router.put('/:id', (req, res) => {
        const sql = 'UPDATE Expenses SET expenseName = ?, expenseAmount = ?, expenseDate = ?, expenseCategory = ? WHERE expenseID = ?';
        const values = [
            req.body.expenseName,
            req.body.expenseAmount,
            req.body.expenseDate,
            req.body.expenseCategory,
            req.params.id
        ];

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error updating expense' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Expense not found' });
            }
            return res.json({ message: 'Expense updated successfully' });
        });
    });

    router.delete('/:id', (req, res) => {
        const sql = 'DELETE FROM Expenses WHERE expenseID = ?';
        db.query(sql, [req.params.id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error deleting expense' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Expense not found' });
            }
            return res.json({ message: 'Expense deleted successfully' });
        });
    });

    return router;
};