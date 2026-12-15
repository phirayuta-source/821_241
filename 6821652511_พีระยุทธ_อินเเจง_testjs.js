// string, number, boolean

let name = "John"; // string
let age = 30; // number
let isStudent = true; // boolean

console.log("Name:", name);
console.log("Age:", age);

let x = 10;
let y = 60;

if (x > y) {
    console.log(x + " is greater than " + y);
}

if (x > y) {
    console.log( "x is greater than " + y);
} else {
    console.log( "x is not greater than " + y);
}
/*
if (condition1) {
   
} else if (condition2) {
    
} else {
    // code to be executed if neither condition1 nor condition2 is true
}
*/
let score = 80;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}