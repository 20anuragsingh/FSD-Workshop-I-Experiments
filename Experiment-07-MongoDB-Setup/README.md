# Experiment 07: MongoDB Database and Collection Setup

## Aim
Install or access MongoDB locally or via MongoDB Atlas and create a database named `studentDB` with a collection named `students`.

## Steps to Run

### Option 1: Run Script
Local MongoDB:
```bash
mongosh < setup.js
```
MongoDB Atlas:
```bash
mongosh "YOUR_ATLAS_CONNECTION_STRING" < setup.js
```

### Option 2: Interactive `mongosh` Commands
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
show dbs
show collections
db.students.find()
```

## Result
The `studentDB` database and `students` collection are created, and the sample student document is inserted and displayed. Save the screenshot as `output/Experiment-07.png`.
