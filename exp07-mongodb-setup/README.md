# Experiment 7: MongoDB Database and Collection Setup

## Interactive `mongosh` Commands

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

## Run via Script

Local MongoDB:
```bash
mongosh < setup.js
```

MongoDB Atlas:
```bash
mongosh "YOUR_ATLAS_CONNECTION_STRING" < setup.js
```
