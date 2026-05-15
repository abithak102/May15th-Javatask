let employees = [
    { name: "Arun", salary: 45000 },
    { name: "Meera", salary: 60000 },
    { name: "Rahul", salary: 75000 },
    { name: "Anu", salary: 30000 }
];

// Filter employees with salary above 50000
let highSalaryEmployees = employees.filter(emp => emp.salary > 50000);

console.log(highSalaryEmployees);