# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using `graphql` and `express-graphql` integrated with Express.

## Steps to Run
```bash
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and run:
```graphql
query {
  students { id name age branch }
}
```
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
The GraphiQL interface loads at `/graphql` and returns only the requested fields for all students or a single student by ID. Save the screenshot as `output/Experiment-04.png`.
