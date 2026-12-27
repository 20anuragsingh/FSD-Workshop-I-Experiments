# Student REST API (Experiment 10)

## Overview
A simple RESTful API built with Express.js and MongoDB (Mongoose) for managing student records, organized with a clean folder structure and ready for GitHub submission.

## Features
- Create, read, update, and delete student records
- Schema validation using Mongoose
- Environment-based configuration with `dotenv`
- Clean separation of models and routes

## Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- Postman (for testing)
- Git & GitHub

## Folder Structure
```text
exp10-github/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Prerequisites
- Node.js LTS
- MongoDB running locally or a MongoDB Atlas cluster

## Installation
```bash
npm install
```

## Environment Setup
Copy `.env.example` to `.env` and set your values (never commit `.env`):
```bash
cp .env.example .env
```

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

## Run
```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description | Status Code |
| ------ | -------- | ----------- | ----------- |
| GET | `/` | Health check message | `200 OK` |
| POST | `/students` | Create a new student | `201 Created` |
| GET | `/students` | Get all students | `200 OK` |
| PUT | `/students/:id` | Update a student by ID | `200 OK` |
| DELETE | `/students/:id` | Delete a student by ID | `200 OK` |

## Testing with Postman
1. **POST** `http://localhost:3000/students` with JSON body:
   ```json
   {
     "rollNo": "CSE201",
     "name": "Anaya",
     "age": 20,
     "branch": "CSE"
   }
   ```
2. **GET** `http://localhost:3000/students`
3. **PUT** `http://localhost:3000/students/{id}` with JSON body `{ "age": 21 }`
4. **DELETE** `http://localhost:3000/students/{id}`

## GitHub Submission Commands
```bash
git init
git add .
git commit -m "Initial student REST API"
git branch -M main
git remote add origin https://github.com/USERNAME/fsd-student-api.git
git push -u origin main
```

> Verify that `.env` and `node_modules/` are NOT uploaded to GitHub.
