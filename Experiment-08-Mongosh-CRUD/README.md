# Experiment 08: MongoDB CRUD Operations Using `mongosh`

## Aim
On `studentDB.students`, insert five student records, find students older than 20, update a student's age using `$set`, and delete one student.

## Steps to Run

### Option 1: Run Script
```bash
mongosh < crud.js
```

### Option 2: Interactive `mongosh` Commands
```javascript
use studentDB

db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })
db.students.deleteOne({ rollNo: "CSE104" })
db.students.find()
```

## Result
Five documents are inserted, students older than 20 are retrieved, `CSE102` age is updated to `22`, `CSE104` is deleted, and four documents remain. Save the screenshot as `output/Experiment-08.png`.
