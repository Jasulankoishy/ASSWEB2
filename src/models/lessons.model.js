const pool = require('../db');

function mapLesson(row) {
    return {
        id: row.id,
        title: row.title,
        durationMin: row.duration_min,
        createdAt: row.created_at.toISOString()
    };
}

async function findAll(courseId) {
    const result = await pool.query(
        `SELECT * FROM lessons
         WHERE course_id = $1
         ORDER BY created_at, id`,
        [courseId]
    );

    return result.rows.map(mapLesson);
}

async function create(courseId, data) {
    const result = await pool.query(
        `INSERT INTO lessons (course_id, title, duration_min)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [courseId, data.title, data.durationMin]
    );

    return mapLesson(result.rows[0]);
}

async function remove(courseId, lessonId) {
    const result = await pool.query(
        `DELETE FROM lessons
         WHERE course_id = $1 AND id = $2`,
        [courseId, lessonId]
    );

    return result.rowCount > 0;
}

function validate(data) {
    const errors = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return ['Request body must be an object'];
    }

    if (typeof data.title !== 'string' || !data.title.trim()) {
        errors.push('title must be a non-empty string');
    }

    if (!Number.isInteger(data.durationMin) ||
        data.durationMin <= 0) {
        errors.push('durationMin must be a positive integer');
    }

    return errors;
}

module.exports = {
    findAll,
    create,
    remove,
    validate
};