const courses = require('../models/courses.model');
const lessons = require('../models/lessons.model');

async function requireCourse(req, res, next) {
    const course = await courses.findById(req.params.id);

    if (!course) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Course not found'
            }
        });
    }

    next();
}

async function getLessons(req, res) {
    const data = await lessons.findAll(req.params.id);

    res.status(200).json({
        count: data.length,
        data
    });
}

async function createLesson(req, res) {
    const lesson = await lessons.create(req.params.id, req.body);

    res.status(201).json({ data: lesson });
}

async function deleteLesson(req, res) {
    if (!courses.isValidUUID(req.params.lessonId) ||
        !await lessons.remove(req.params.id, req.params.lessonId)) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Lesson not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    requireCourse,
    getLessons,
    createLesson,
    deleteLesson
};