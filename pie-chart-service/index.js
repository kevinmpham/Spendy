require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5002;

app.use('/api/pie-chart', createPieChartRouter());

app.listen(port, () => {
    console.log(`Pie chart service is running on port ${port}`);
});