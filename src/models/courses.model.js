const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const FILE_PATH = path.join(
    __dirname, '..', '..', 'data', 'courses.json'
);

async function readAll() {
    try {
        const content = await fs.readFile(FILE_PATH, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }
        throw error;
    }
}

async function writeAll(courses) {
    await fs.mkdir(path.dirname(FILE_PATH), {
        recursive: true
    });

    await fs.writeFile(
        FILE_PATH,
        JSON.stringify(courses, null, 2),
        'utf8'
    );
}

async function findAll(level) {
    const courses = await readAll();

    if (level === undefined) {
        return courses;
    }

    return courses.filter(course =>
        course.level.toLowerCase() === String(level).toLowerCase()
    );
}

async function findById(id) {
    const courses = await readAll();
    return courses.find(course => course.id === id);
}

async function create(data) {
    const courses = await readAll();
    const now = new Date().toISOString();

    const course = {
        id: crypto.randomUUID(),
        title: data.title,
        instructor: data.instructor,
        level: data.level,
        credits: data.credits,
        createdAt: now,
        updatedAt: now
    };

    courses.push(course);
    await writeAll(courses);

    return course;
}

async function update(id, data, partial = false) {
    const courses = await readAll();

    const index = courses.findIndex(course => course.id === id);

    if (index === -1) {
        return null;
    }

    const old = courses[index];
    const updated = partial ? { ...old } : {};

    for (const field of ['title', 'instructor', 'level', 'credits']) {
        if (Object.hasOwn(data, field)) {
            updated[field] = data[field];
        }
    }

    updated.id = old.id;
    updated.createdAt = old.createdAt;
    updated.updatedAt = new Date().toISOString();

    courses[index] = updated;

    await writeAll(courses);

    return updated;
}

async function remove(id) {
    const courses = await readAll();

    const index = courses.findIndex(course => course.id === id);

    if (index === -1) {
        return false;
    }

    courses.splice(index, 1);
    await writeAll(courses);

    return true;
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
    readAll,
    writeAll,
    findAll,
    findById,
    create,
    update,
    remove,
    validate
};