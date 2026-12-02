require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const port = process.env.PORT || 5001;

// This is the URL of the expense service, change it if the expense service is running on a different host or port
const expenseServiceUrl = process.env.EXPENSE_SERVICE_URL || 'http://localhost:5000';

// This function escapes a value for CSV output, wrapping it in quotes and escaping any existing quotes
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

    // Add each expense as a row in the CSV, escaping values as needed
    const rows = [];
    const header = [];
    for (const [, heading] of columns) {
        header.push(escapeCsvValue(heading));
    }
    rows.push(header.join(','));

    for (const expense of expenses) {
        const values = [];
        for (const [key] of columns) {
            values.push(escapeCsvValue(expense[key]));
        }
        rows.push(values.join(','));
    }

    return rows.join('\r\n');
}

// Endpoint to fetch ALL expenses from the expense service and return them as a CSV file
app.get('/expenses.csv', async (req, res) => {
    try {
        const response = await fetch(`${expenseServiceUrl}/getexpenses`);
        if (!response.ok) {
            console.error(`Expense service returned HTTP ${response.status}`);
            return res.status(502).json({ message: 'Unable to fetch expenses' });
        }

        // Retrieve the expenses from the expense service and ensure it's an array
        const expenses = await response.json();
        if (!Array.isArray(expenses)) {
            console.error('Expense service returned an invalid response');
            return res.status(502).json({ message: 'Invalid response from expense service' });
        }

        res
            .type('text/csv')
            .attachment('expenses.csv')
            .send(generateCsv(expenses));
    } catch (err) {
        console.error('Error fetching expenses for CSV export:', err);
        res.status(502).json({ message: 'Unable to fetch expenses' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});