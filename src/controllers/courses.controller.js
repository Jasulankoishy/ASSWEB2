const openLibrary = require('../services/openLibrary.service');
const lessons = require('../models/lessons.model');
const model = require('../models/courses.model');

async function getCourses(req, res) {
    const courses = await model.findAll(req.query.level);

    res.status(200).json({
        count: courses.length,
        data: courses
    });
}

async function getCourse(req, res) {
    const course = await model.findById(req.params.id);

    if (!course) {
        return notFound(res);
    }

    course.lessons = await lessons.findAll(course.id);

    res.status(200).json({ data: course });
}

async function createCourse(req, res) {
    const course = await model.create(req.body);

    res.location(`/api/courses/${course.id}`);
    res.status(201).json({ data: course });
}

async function replaceCourse(req, res) {
    const course = await model.update(
        req.params.id, req.body, false
    );

    if (!course) {
        return notFound(res);
    }

    res.status(200).json({ data: course });
}

async function updateCourse(req, res) {
    const course = await model.update(
        req.params.id, req.body, true
    );

    if (!course) {
        return notFound(res);
    }

    res.status(200).json({ data: course });
}

async function deleteCourse(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return notFound(res);
    }

    res.status(204).end();
}

function notFound(res) {
    return res.status(404).json({
        error: {
            status: 404,
            message: 'Course not found'
        }
    });
}
async function getReading(req, res) {
    const course = await model.findById(req.params.id);

    if (!course) {
        return notFound(res);
    }

    try {
        const data = await openLibrary.getReading(course.title);

        res.status(200).json({ data });

    } catch (error) {
        if (![404, 502, 504].includes(error.status)) {
            throw error;
        }

        res.status(error.status).json({
            error: {
                status: error.status,
                message: error.message
            }
        });
    }
}
module.exports = {
    getCourses,
    getCourse,
    createCourse,
    replaceCourse,
    updateCourse,
    deleteCourse,
    getReading
};