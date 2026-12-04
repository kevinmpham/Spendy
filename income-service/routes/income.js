const express = require('express');

const router = express.Router();

router.get('/:id', (req, res) => {
    const db = req.app.locals.db;
    const sql = 'SELECT * FROM Incomes WHERE incomeID = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Error fetching income' });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: 'Income not found' });
        }
        return res.json(result[0]);
    });
});

router.put('/:id', (req, res) => {
    const db = req.app.locals.db;
    const sql = 'UPDATE Incomes SET incomeAmount = ? WHERE incomeID = ?';
    const values = [req.body.incomeAmount, req.params.id];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Error updating income' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Income not found' });
        }
        return res.json({ message: 'Income updated successfully' });
    });
});

module.exports = router;