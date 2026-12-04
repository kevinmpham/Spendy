require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const spendingAlerts = require('./routes/spendingAlerts');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5005;

app.use('/api/spending-alerts', spendingAlerts);

app.listen(port, () => {
    console.log(`Spending alerts service is running on port ${port}`);
});