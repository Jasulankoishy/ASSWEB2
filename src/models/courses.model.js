const fs = require('fs/promises');
const path = require('path');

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

module.exports = { readAll, writeAll };