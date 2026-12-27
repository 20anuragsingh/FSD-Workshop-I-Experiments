// Experiment 7: MongoDB Database and Collection Setup
// Run in mongosh: mongosh < setup.js

use("studentDB");

db.createCollection("students");

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
});

print("\n--- Databases ---");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("\n--- Collections in studentDB ---");
printjson(db.getCollectionNames());

print("\n--- Documents in students ---");
printjson(db.students.find().toArray());
