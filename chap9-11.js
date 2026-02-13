// 1


var city = prompt("Enter your city name:");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}

// 2

var gender = prompt("Enter your gender (male/female):");

if (gender === "male") {
    alert("Good Morning Sir.");
}
else if (gender === "female") {
    alert("Good Morning Ma'am.");
}

// 3

var color = prompt("Enter traffic signal color (Red/Yellow/Green):");

if (color === "Red") {
    alert("Must Stop");
}
else if (color === "Yellow") {
    alert("Ready to move");
}
else if (color === "Green") {
    alert("Move now");
}

// 4

var fuel = prompt("Enter remaining fuel in litres:");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// 5

var a = 4;
if (++a === 5){
   alert("given condition for variable a is true");
}

var b = 82;

if (b++ === 83){
   alert("given condition for variable b is true");
}


var c = 12;

if (c++ === 13){
   alert("condition 1 is true");
}

if (c === 13){
   alert("condition 2 is true");
}

if (++c < 14){
   alert("condition 3 is true");
}

if(c === 14){
   alert("condition 4 is true");
}


// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
   alert("The cost equals");
}

// e

if (true){
   alert("True");
}

if (false){
   alert("False");
}

// f.
if ("car" < "cat"){
   alert("car is smaller than cat");
}

// 6


// Input
var totalMarks = +prompt("Enter total marks:");
var marksObtained = +prompt("Enter marks obtained:");

// Percentage 
var percentage = (marksObtained / totalMarks) * 100;

var grade;
var remarks;

// Grade
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

// Output
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + marksObtained + "<br>");
document.write("Percentage : " + percentage + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);

// 7
let secretNum = 7; //  any number 1-10
let userGuess = Number(+prompt("Guess the secret number (1 to 10):"));

if (userGuess === secretNum) {
    alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNum) {
    alert("Close enough to the correct answer");
} else {
    alert("Try again!");
}

// 8

let num = Number(+prompt("Enter a number to check divisibility by 3:"));

if (num % 3 === 0) {
    alert(num + " is divisible by 3.");
}

// 9

let checkNum = Number(+prompt("Enter a number to check if it's Even or Odd:"));

if (checkNum % 2 === 0) {
    alert("It is an even number.");
} else {
    alert("It is an odd number.");
}

// 10

let T = Number(+prompt("Enter the temperature:"));

if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today’s Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("It's freezing!");
}

// 11

let firstNum = Number(+prompt("Enter first number:"));
let secondNum = Number(+prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /, %):");
let result;

if (operation === "+") {
    result = firstNum + secondNum;
} else if (operation === "-") {
    result = firstNum - secondNum;
} else if (operation === "*") {
    result = firstNum * secondNum;
} else if (operation === "/") {
    result = firstNum / secondNum;
} else if (operation === "%") {
    result = firstNum % secondNum;
} else {
    result = "Invalid Operation";
}

alert("Result: " + result);