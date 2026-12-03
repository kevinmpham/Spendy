const express = require('express');
const axios = require('axios');
const router = express.Router();

const chartColors = [
    '#4e79a7',
    '#f28e2b',
    '#e15759',
    '#76b7b2',
    '#59a14f',
    '#edc949',
    '#af7aa1',
    '#ff9da7',
    '#9c755f',
    '#17becf'
];

router.get('/:month/:year', async (req, res) => {
    const month = Number(req.params.month);
    const year = Number(req.params.year);

    if (!Number.isInteger(month) || month < 1 || month > 12 ||
        !Number.isInteger(year) || year < 1) {
        return res.status(400).json({ message: 'Invalid month or year' });
    }

    const expenseServiceUrl = req.app.locals.expenseServiceUrl;

    try {
        const response = await axios.get(`${expenseServiceUrl}/api/expenses/${month}/${year}`);
        const expenses = response.data;

        const totalsByCategory = new Map();
        for (const expense of expenses) {

            const amount = Number(expense.expenseAmount);
            const category = expense.expenseCategory || 'Uncategorized';

            // Accumulate the total amount for each category
            totalsByCategory.set(category, (totalsByCategory.get(category) || 0) + amount);
        }

        const categories = [];
        for (const [category, total] of totalsByCategory) {
            categories.push([category, total]);
        }
        // Sort categories by total amount in descending order, and alphabetically for ties
        categories.sort(([categoryA, totalA], [categoryB, totalB]) =>
            totalB - totalA || categoryA.localeCompare(categoryB)
        );

        return res.json({
            labels: categories.map(([category]) => category),
            datasets: [{
                label: 'Expenses',
                data: categories.map(([, total]) => Number(total.toFixed(2))),
                backgroundColor: categories.map((_, index) => chartColors[index % chartColors.length])
            }]
        });
    } catch (err) {
        if (axios.isAxiosError(err) && err.response) {
            console.error(`Expense service returned HTTP ${err.response.status}`);
        } else {
            console.error('Error fetching monthly expenses for pie chart:', err);
        }
        return res.status(502).json({ message: 'Unable to fetch expenses' });
    }
});

module.exports = router;
