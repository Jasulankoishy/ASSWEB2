function apiError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

async function getReading(subject) {
    const slug = subject.trim().toLowerCase().replace(/\s+/g, '_');

    const url = `https://openlibrary.org/subjects/${encodeURIComponent(slug)}.json?limit=5`;

    try {
        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw apiError(502, 'Open Library service is unavailable');
        }

        const data = await response.json();

        if (!Array.isArray(data.works) || data.works.length === 0) {
            throw apiError(404, 'No books found for this subject');
        }

        const books = data.works.slice(0, 5).map(book => ({
            title: book.title,
            authors: (book.authors || []).map(author => author.name),
            year: book.first_publish_year ?? null
        }));

        return { books };

    } catch (error) {
        if (error.name === 'TimeoutError' ||
            error.name === 'AbortError') {
            throw apiError(504, 'Open Library request timed out');
        }

        if (error.status) {
            throw error;
        }

        throw apiError(502, 'Open Library service is unavailable');
    }
}

module.exports = { getReading };