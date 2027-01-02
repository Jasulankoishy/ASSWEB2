const pool = require('../db');

function isValidUUID(id) {
    return typeof id === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

function mapCourse(row) {
    return {
        id: row.id,
        title: row.title,
        ...(row.instructor !== null && { instructor: row.instructor }),
        level: row.level,
        ...(row.credits !== null && { credits: row.credits }),
        createdAt: row.created_at.toISOString(),
        updatedAt: row.updated_at.toISOString()
    };
}

async function findAll(level) {
    const result = level === undefined
        ? await pool.query('SELECT * FROM courses ORDER BY created_at')
        : await pool.query(
            'SELECT * FROM courses WHERE LOWER(level) = LOWER($1) ORDER BY created_at',
            [level]
        );

    return result.rows.map(mapCourse);
}

async function findById(id) {
    if (!isValidUUID(id)) return null;

    const result = await pool.query(
        'SELECT * FROM courses WHERE id = $1',
        [id]
    );

    return result.rows.length
        ? mapCourse(result.rows[0])
        : null;
}

async function create(data) {
    const result = await pool.query(
        `INSERT INTO courses (title, instructor, level, credits)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [data.title, data.instructor ?? null, data.level, data.credits ?? null]
    );

    return mapCourse(result.rows[0]);
}

async function update(id, data, partial = false) {
    if (!isValidUUID(id)) return null;

    const result = await pool.query(
        `UPDATE courses SET
            title = CASE WHEN $6 THEN COALESCE($1, title) ELSE $1 END,
            instructor = CASE WHEN $6 THEN COALESCE($2, instructor) ELSE $2 END,
            level = CASE WHEN $6 THEN COALESCE($3, level) ELSE $3 END,
            credits = CASE WHEN $6 THEN COALESCE($4, credits) ELSE $4 END,
            updated_at = now()
         WHERE id = $5
         RETURNING *`,
        [
            data.title ?? null,
            data.instructor ?? null,
            data.level ?? null,
            data.credits ?? null,
            id,
            partial
        ]
    );

    return result.rows.length
        ? mapCourse(result.rows[0])
        : null;
}

async function remove(id) {
    if (!isValidUUID(id)) return false;

    const result = await pool.query(
        'DELETE FROM courses WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
}

function validate(data, partial = false) {
    const errors = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return ['Request body must be an object'];
    }

    if (!partial || Object.hasOwn(data, 'title')) {
        if (typeof data.title !== 'string' || !data.title.trim()) {
            errors.push('title is required and must be a non-empty string');
        }
    }

    if (!partial || Object.hasOwn(data, 'level')) {
        if (!['beginner', 'intermediate', 'advanced'].includes(data.level)) {
            errors.push('level must be beginner, intermediate or advanced');
        }
    }

    if (Object.hasOwn(data, 'instructor')) {
        if (typeof data.instructor !== 'string') {
            errors.push('instructor must be a string');
        }
    }

    if (Object.hasOwn(data, 'credits')) {
        if (!Number.isInteger(data.credits) ||
            data.credits < 1 || data.credits > 10) {
            errors.push('credits must be an integer from 1 to 10');
        }
    }

    return errors;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    validate,
    isValidUUID
};