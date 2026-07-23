console.log("Welcome to the Student Record System");


let systemname = "Student Record Managment System";
let totalnumstudents = 50;

console.log("System Name:", systemname);
console.log("Total Students:", totalnumstudents);

totalnumstudents = 55;

console.log("Updated Total Students:", totalnumstudents);

let marks = 98;
let studentname = "Ankit";
let ispassed = true;

console.log(typeof marks);
console.log(typeof studentname);
console.log(typeof ispassed);



let student1 = 85;
let student2 = 92;
let student3 = 78;
let average = (student1 + student2 + student3) / 3;
console.log("Average Marks:", average);


let students = [
    { name: "Ankit", marks: 95 },
    { name: "Joshua", marks: 88 },
    { name: "Evan", marks: 91 },
    { name: "Dean", marks: 79 }
];
for (let student of students) {
    console.log("Name:", student.name);
    console.log("Marks:", student.marks);
}




let students = [
    { name: "Ankit", marks: 95 },
    { name: "Joshua", marks: 88 },
    { name: "Evan", marks: 91 }
];

students.push({ name: "Dean", marks: 99 });

let topper = students[0];

for (let student of students) {
    if (student.marks > topper.marks) {
        topper = student;
    }
}

console.log("Highest Marks Student:");
console.log(topper);

let students = [
    { name: "Ankit", marks: 95 },
    { name: "Joshua", marks: 88 },
    { name: "Evan", marks: 91 },
    { name: "Dean", marks: 80 }
];

students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log(students);


let student = {
    name: "Ankit",
    age: 20,
    rollNo: 2462036,
    course: "B.Tech CSE AI & ML",
    marks: 95
};

console.log(student.name);
console.log(student.age);
console.log(student.rollNo);
console.log(student.course);
console.log(student.marks);



function checkResult(name, marks) {
    if (marks >= 40) {
        return name + " : Pass";
    } else {
        return name + " : Fail";
    }
}

console.log(checkResult("Ankit", 95));
console.log(checkResult("Evan", 35));



let student = {
    name: "Ankit",
    rollNo: 2462036,
    course: "B.Tech CSE AI & ML",
    marks: 95
};

console.log(`Student Name : ${student.name}
Roll Number : ${student.rollNo}
Course : ${student.course}
Marks : ${student.marks}`);