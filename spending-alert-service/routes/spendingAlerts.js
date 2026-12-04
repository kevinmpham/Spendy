const express = require('express');
const axios = require('axios');

const router = express.Router();

async function getServiceData(url, serviceName) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response) {
                throw new Error(`${serviceName} returned HTTP ${error.response.status}`, { cause: error });
            }
            throw new Error(`Unable to connect to ${serviceName}`, { cause: error });
        }
        throw error;
    }
}

router.get('/:month/:year', async (req, res) => {
    const month = Number(req.params.month);
    const year = Number(req.params.year);

    const expenseServiceUrl = (process.env.EXPENSE_SERVICE_URL);
    const incomeServiceUrl = (process.env.INCOME_SERVICE_URL);
    const incomeId = encodeURIComponent(process.env.INCOME_ID || '1');

    try {
        const expenses = await getServiceData(`${expenseServiceUrl}/api/expenses/${month}/${year}`, 'Expense service');

        let totalExpenseCents = 0;
        for (const expense of expenses) {
            const amount = Number(expense.expenseAmount);

            totalExpenseCents += Math.round(amount * 100);
        }

        const income = await getServiceData(`${incomeServiceUrl}/api/income/${incomeId}`,'Income service');
        const incomeAmount = Number(income && income.incomeAmount);

        const incomeCents = Math.round(incomeAmount * 100);
        let message;

        // Determine the spending alert message based on the total expenses and income
        if (totalExpenseCents * 4 < incomeCents * 3) {
            message = "Great job! You're at less than 75% utilization this month!";
        } else if (totalExpenseCents <= incomeCents) {
            message = "Warning! You've reached 75% utilization for the month!";
        } else {
            message = 'You are over budget for the month!';
        }

        return res.json({
            message,
            totalExpenses: totalExpenseCents / 100,
            income: incomeCents / 100,
            utilizationPercent: incomeCents === 0
                ? null
                : Number(((totalExpenseCents / incomeCents) * 100).toFixed(2))
        });
    } catch (error) {
        console.error(error);
        return res.status(502).json({ message: error.message });
    }
});

module.exports = router;