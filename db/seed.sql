WITH inserted_courses AS (
    INSERT INTO courses (title, instructor, level, credits)
    VALUES
        ('Python', 'John Smith', 'beginner', 5),
        ('JavaScript', 'Mike Brown', 'intermediate', 4),
        ('Databases', 'Anna Wilson', 'advanced', 6),
        ('Java', 'David Lee', 'beginner', 5),
        ('Computer Science', 'Emma White', 'intermediate', 3)
    RETURNING id, title
)
INSERT INTO lessons (course_id, title, duration_min)
SELECT c.id, l.lesson_title, l.duration_min
FROM inserted_courses c
JOIN (
    VALUES
        ('Python', 'Introduction to Python', 30),
        ('Python', 'Variables and Data Types', 45),
        ('JavaScript', 'Introduction to JavaScript', 30),
        ('JavaScript', 'Functions', 40),
        ('Databases', 'Introduction to SQL', 35),
        ('Databases', 'SQL Joins', 50),
        ('Java', 'Introduction to Java', 30),
        ('Java', 'Classes and Objects', 45),
        ('Computer Science', 'Algorithms', 40),
        ('Computer Science', 'Data Structures', 50)
) AS l(course_title, lesson_title, duration_min)
ON c.title = l.course_title;