const express = require('express');

// This function escapes a value for CSV output, wrapping it in quotes and escaping any existing quotes.
function escapeCsvValue(value) {
    const text = value == null ? '' : String(value);
    return `"${text.replace(/"/g, '""')}"`;
}

function generateCsv(expenses) {
    const columns = [
        ['expenseID', 'Expense ID'],
        ['expenseName', 'Name'],
        ['expenseAmount', 'Amount'],
        ['expenseDate', 'Date'],
        ['expenseCategory', 'Category']
    ];

    const rows = [columns.map(([, heading]) => escapeCsvValue(heading)).join(',')];
    for (const expense of expenses) {
        rows.push(columns.map(([key]) => escapeCsvValue(expense[key])).join(','));
    }

    return rows.join('\r\n');
}

module.exports = (expenseServiceUrl) => {
    const router = express.Router();

    router.get('/', async (req, res) => {
        try {
            const response = await fetch(`${expenseServiceUrl}/api/expenses`);
            if (!response.ok) {
                console.error(`Expense service returned HTTP ${response.status}`);
                return res.status(502).json({ message: 'Unable to fetch expenses' });
            }

            const expenses = await response.json();
            if (!Array.isArray(expenses)) {
                console.error('Expense service returned an invalid response');
                return res.status(502).json({ message: 'Invalid response from expense service' });
            }

            return res
                .type('text/csv')
                .attachment('expenses.csv')
                .send(generateCsv(expenses));
        } catch (err) {
            console.error('Error fetching expenses for CSV export:', err);
            return res.status(502).json({ message: 'Unable to fetch expenses' });
        }
    });

    return router;
};