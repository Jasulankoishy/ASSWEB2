const express = require('express');
const controller = require('../controllers/lessons.controller');
const validateLesson = require('../middleware/validateLesson');

const router = express.Router();

function methodNotAllowed(allowed) {
    return (req, res) => {
        res.setHeader('Allow', allowed);

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    };
}

router.route('/:id/lessons')
    .get(controller.requireCourse, controller.getLessons)
    .post(
        controller.requireCourse,
        validateLesson,
        controller.createLesson
    )
    .all(methodNotAllowed('GET, HEAD, POST'));

router.route('/:id/lessons/:lessonId')
    .delete(controller.requireCourse, controller.deleteLesson)
    .all(methodNotAllowed('DELETE'));

module.exports = router;