//Personal Profile...
const student={
    name: "Ojedokun Kafilat",
    age: 24,
    city : "Ibadan",
    course: "Software Engineering",
    skills: [ "HTML", "CSS", "JavaScript" ]
};

//String Operation
console.log("\n===NAME===");
console.log("Name:", student.name.toUpperCase());
console.log("First name:", student.name.slice(0,8));

//Arithemetic Operation
console.log("\n===AGE===");
const currentAge=student.age;
const futureAge= currentAge + 10;
console.log("Age in 10 years:", futureAge);

//Skills Operation
console.log("\n===SKILLS===");
console.log("Skills:",student.skills.join(","));
console.log("My first Skills:", student.skills[0]);

//Template literal
console.log(`Hello, I am a student in ${student.city}`);
console.log(`I am studying ${student.course}`);

//Skills length
console.log("Total skills:", student.skills.length);

//Update Skills
student.skills.push("Node.js");
console.log("Updated skills:", student.skills);

//Comparison
const isNotCourse=student.course !=="CyberSecurity";
console.log("Is it CyberSecurity?:", isNotCourse);

//Type of checks
const ageType=typeof student.age;
console.log("data type of my age is:", ageType)