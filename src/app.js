const express = require('express');
const coursesRouter = require('./routes/courses.routes');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Koishybay Zhasulan',
        group: 'SE-2537',
        variant: 6,
        resource: 'Courses',
        endpoints: [
            'GET /',
            'GET /api/courses',
            'GET /api/courses/:id',
            'POST /api/courses',
            'PUT /api/courses/:id',
            'PATCH /api/courses/:id',
            'DELETE /api/courses/:id'
        ]
    });
});

app.use('/api/courses', coursesRouter);
app.all('/', (req, res) => {
    res.setHeader('Allow', 'GET, HEAD');

    res.status(405).json({
        error: {
            status: 405,
            message: 'Method not allowed'
        }
    });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;