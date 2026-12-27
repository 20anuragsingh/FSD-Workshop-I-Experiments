# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
Create a REST API using Express and MongoDB (Mongoose) with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Steps to Run
```bash
npm install
cp .env.example .env
# Update MONGODB_URI in .env if using MongoDB Atlas
node server.js
```
Test in Postman:
- `POST http://localhost:3000/students` with `{ "rollNo": "CSE201", "name": "Anaya", "age": 20, "branch": "CSE" }`
- `GET http://localhost:3000/students`
- `PUT http://localhost:3000/students/{id}` with `{ "age": 21 }`
- `DELETE http://localhost:3000/students/{id}`

## Result
The Express server connects to MongoDB and handles full CRUD operations with validation and proper HTTP status codes. Save screenshot(s) in `output/` (e.g. `output/Experiment-09.png`).
