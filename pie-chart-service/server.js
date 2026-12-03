require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pieChartRouter = require('./routes/pie-chart');
const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5002;
app.locals.expenseServiceUrl = process.env.EXPENSE_SERVICE_URL || 'http://localhost:5000';

app.use('/api/pie-chart', pieChartRouter);

app.listen(port, () => {
    console.log(`Pie chart service is running on port ${port}`);
});