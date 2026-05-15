let presentStudents = ["Arun", "Rahul", "Sneha"];
let absentStudents = ["Maya", "Akhil"];

// Merge arrays using spread operator
let allStudents = [...presentStudents, ...absentStudents];

// Add new student
allStudents.push("Neha");

console.log(allStudents);