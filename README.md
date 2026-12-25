# Assignment 2 - Courses REST API

## Student Information

- Name: Koishybay Zhasulan
- Group: SE-2537
- Last digit of Student ID: 6
- Variant: 6
- Resource: Courses

## Technologies

- Node.js 22+
- Express 5
- MVC architecture
- JSON file storage
- Postman

## Installation and Running

npm install

npm start

npm run dev

Server: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API information |
| GET | /api/courses | Get all courses |
| GET | /api/courses?level=beginner | Filter courses |
| GET | /api/courses/:id | Get one course |
| POST | /api/courses | Create course |
| PUT | /api/courses/:id | Replace course |
| PATCH | /api/courses/:id | Update course |
| DELETE | /api/courses/:id | Delete course |

## Architecture

The application uses MVC architecture.
Middleware processes incoming requests.
The router directs requests to controllers.
Controllers call the model and return JSON responses.
The model manages validation and JSON file storage.

## What Express Replaced

- Manual HTTP server with Express application.
- Manual routing with express.Router().
- Manual JSON parsing with express.json().
- Manual URL parameter parsing with req.params.
- Manual response creation with res.status().json().

## Custom Middleware

- Request ID
- Logger
- Validation
- Not Found
- Centralized Error Handler

## Testing

The Postman collection is available in the postman folder.

