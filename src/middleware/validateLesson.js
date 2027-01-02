const model = require('../models/lessons.model');

function validateLesson(req, res, next) {
    const errors = model.validate(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    next();
}

module.exports = validateLesson;