const express = require('express');
const controller = require('../controllers/courses.controller');

const router = express.Router();

router.route('/')
    .get(controller.getCourses)
    .post(controller.createCourse);

router.route('/:id')
    .get(controller.getCourse)
    .put(controller.replaceCourse)
    .patch(controller.updateCourse)
    .delete(controller.deleteCourse);

module.exports = router;