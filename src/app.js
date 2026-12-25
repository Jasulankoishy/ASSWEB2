const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Koishybay Zhasulan',
        group: 'SE-2537',
        variant: 6,
        resource: 'Courses'
    });
});

module.exports = app;