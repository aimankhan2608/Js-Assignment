// 1..
var a = 10;

document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("<br><br>");

// ++a
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// a++
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// --a
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// a--
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");


// 2..


var a = 2, b = 1;

var result = --a - --b + ++b + b--;

// STEPS
//  --a
// // a = 1
// --b
// // b = 0
// --a - --b
// // 1 - 0 = 1

//  ++b
// // b = 1
// --a - --b + ++b

// // 1 - 0 + 1 = 2

//  b--

// // b = 0

// --a - --b + ++b + b--
// // 1 - 0 + 1 + 1 = 3

// final values

document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result);


// 3..

var userName = prompt("Enter your name:");

// Greet..
alert("Hello " + userName + "! Welcome to our website.");


// 4..

var number = +prompt("Enter a number for multiplication table:");

if (number === "" || number === null) {
    number = 5;
}

document.write("<h3>Multiplication Table of " + number + "</h3>");

for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}

// 5..


// Subject
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

// Total Marks
var totalMarks = 100;

// Obtained Marks
var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// Calculation
var totalObtained = marks1 + marks2 + marks3;
var grandTotal = totalMarks * 3;

var percentage1 = (marks1 / totalMarks) * 100;
var percentage2 = (marks2 / totalMarks) * 100;
var percentage3 = (marks3 / totalMarks) * 100;
var overallPercentage = (totalObtained / grandTotal) * 100;

// Table
document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + percentage1 + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + percentage2 + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + percentage3 + "%</td></tr>");

document.write("<tr><th></th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + overallPercentage + "%</th></tr>");

document.write("</table>");
