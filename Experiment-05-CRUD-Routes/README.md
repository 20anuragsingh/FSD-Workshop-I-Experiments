# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests using Node.js's built-in `http` module with in-memory JSON CRUD operations.

## Steps to Run
```bash
node server.js
```
Test in Postman:
- `GET http://localhost:3000/students`
- `POST http://localhost:3000/students` with JSON body `{ "name": "Diya", "age": 21 }`
- `PUT http://localhost:3000/students/{id}` with JSON body `{ "name": "Diya Sharma", "age": 22 }`
- `DELETE http://localhost:3000/students/{id}`

## Result
All four HTTP methods work properly with status codes `200`, `201`, `400`, and `404`. Save screenshots as `output/Experiment-05-GET.png`, `output/Experiment-05-POST.png`, `output/Experiment-05-PUT.png`, and `output/Experiment-05-DELETE.png`.
