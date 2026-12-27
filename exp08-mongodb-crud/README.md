# Experiment 8: MongoDB CRUD Operations Using `mongosh`

## Interactive `mongosh` Commands

```javascript
use studentDB

// Insert 5 documents
db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

// Find all
db.students.find()

// Find students older than 20
db.students.find({ age: { $gt: 20 } })

// Update a student's age using $set
db.students.findOne({ rollNo: "CSE102" })
db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })
db.students.findOne({ rollNo: "CSE102" })

// Delete one student
db.students.findOne({ rollNo: "CSE104" })
db.students.deleteOne({ rollNo: "CSE104" })

// Verify remaining records
db.students.find()
```

## Run via Script

```bash
mongosh < crud.js
```
