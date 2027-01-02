const express = require('express');
const controller = require('../controllers/courses.controller');
const validate = require('../middleware/validate');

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

router.route('/')
    .get(controller.getCourses)
    .post(validate, controller.createCourse)
    .all(methodNotAllowed('GET, HEAD, POST'));

router.route('/:id')
    .get(controller.getCourse)
    .put(validate, controller.replaceCourse)
    .patch(validate, controller.updateCourse)
    .delete(controller.deleteCourse)
    .all(methodNotAllowed('GET, HEAD, PUT, PATCH, DELETE'));
router.use('/', require('./lessons.routes'));   
router.route('/:id/reading')
    .get(controller.getReading)
    .all(methodNotAllowed('GET, HEAD'));
module.exports = router;