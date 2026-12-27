// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run in mongosh: mongosh < crud.js

use("studentDB");

// Clear existing sample records so re-running stays clean (optional)
// db.students.deleteMany({});

// 1. CREATE: Insert five student records
print("\n--- Insert 5 Students ---");
printjson(
  db.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
  ])
);

// 2. READ: Display all records
print("\n--- All Students ---");
printjson(db.students.find().toArray());

// 3. READ with condition: Students older than 20
print("\n--- Students with age > 20 ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. UPDATE: Change Diya's age using $set
print("\n--- Before Update (CSE102) ---");
printjson(db.students.findOne({ rollNo: "CSE102" }));

print("\n--- Update Result ---");
printjson(db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } }));

print("\n--- After Update (CSE102) ---");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 5. DELETE: Delete one student (CSE104)
print("\n--- Before Delete (CSE104) ---");
printjson(db.students.findOne({ rollNo: "CSE104" }));

print("\n--- Delete Result ---");
printjson(db.students.deleteOne({ rollNo: "CSE104" }));

// 6. VERIFY: Remaining records
print("\n--- Remaining Students ---");
printjson(db.students.find().toArray());
