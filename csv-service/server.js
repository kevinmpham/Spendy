require('dotenv').config();

const express = require('express');
const cors = require('cors');
const csvExportRouter = require('./routes/csv-export');
const app = express();
app.use(cors());

const port = process.env.PORT || 5001;

// This is the URL of the expense service, change it if the expense service is running on a different host or port
const expenseServiceUrl = process.env.EXPENSE_SERVICE_URL || 'http://localhost:5000';

app.locals.expenseServiceUrl = expenseServiceUrl;
app.use('/api/csv-export', csvExportRouter);

app.listen(port, () => {
    console.log(`CSV service is running on port ${port}`);
});