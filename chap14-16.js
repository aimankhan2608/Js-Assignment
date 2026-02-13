// 1.
let studentNamesLiteral = [];

// 2.
let studentNamesObject = new Array();

// 3. Strings 
let fruits = ["Apple", "Mango", "Orange"];

// 4. Numbers 
let score = [85, 92, 78, 90];

// 5. Boolean 
let boolean = [true, false, true, true];

// 6. Mixed array
let mixArray= ["John", 25, true, { city: "Karachi" }];

// 7

// Declare and initialize 
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h2>Qualifications:</h2>");

for (let i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

// 8

let students = ["Ahmed", "John", "Aeny"];
let scores = [320, 230, 480];
let totalMarks = 500;

for (let i = 0; i < students.length; i++) {
    let percentage = (scores[i] / totalMarks) * 100;
    document.write(`Score of ${students[i]} is ${scores[i]}. Percentage: ${percentage}%<br>`);
}

// 9

// color array
let colors = ["Red", "Green", "Blue"];
document.write("<p>Initial Colors: " + colors + "</p>");

// a.
let colorToAddStart = prompt("What color do you want to add to the beginning?");
colors.unshift(colorToAddStart);
document.write("<p>Added to start: " + colors + "</p>");

// b.
let colorToAddEnd = prompt("What color do you want to add to the end?");
colors.push(colorToAddEnd);
document.write("<p>Added to end: " + colors + "</p>");

// c.
colors.unshift("Yellow", "Purple");
document.write("<p>Added two more to start: " + colors + "</p>");

// d.
colors.shift();
document.write("<p>Deleted first color: " + colors + "</p>");

// e.
colors.pop();
document.write("<p>Deleted last color: " + colors + "</p>");

// f.
let index = +prompt("At which index do you want to add a color?");
let newColor = prompt("Enter the color name:");
colors.splice(index, 0, newColorName); 
document.write("<p>Added color at index " + index + ": " + colors + "</p>");

// g.
let indexDelete = +prompt("At which index do you want to start deleting?");
let countDelete = prompt("How many colors do you want to delete?");
colors.splice(indexToDelete, countToDelete);
document.write("<p>Updated array after deletion: " + colors + "</p>");


// 10


let studentScores = [320, 230, 480, 120];
document.write("Scores of Students: " + studentScores + "<br>");

//  ascending order
studentScores.sort(function(a, b) {
  return a - b;
});

document.write("Ordered Scores of Students: " + studentScores);

// 11

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// Copying 3 city.
let selectedCities = cities.slice(2, 4); 

document.write("<h3>Cities list:</h3>" + cities.join(", "));
document.write("<h3>Selected cities list:</h3>" + selectedCities.join(", "));

// 12

var arr = ["This", "is", "my", "cat"];
var singleString = arr.join(" ");

document.write("<h3>Array:</h3>" + arr + "<br>");
document.write("<h3>String:</h3>" + singleString);

// 13


let devices = [];

devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write("Devices: " + devices + "<br><br>");

document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");


// 14

let devicesLIFO = [];
devicesLIFO.push("keyboard");
devicesLIFO.push("mouse");
devicesLIFO.push("printer");
devicesLIFO.push("monitor");

document.write("Devices:<br>" + devicesLIFO + "<br><br>");

// lifo
document.write("Out:<br>" + devicesLIFO.pop() + "<br>");
document.write("Out:<br>" + devicesLIFO.pop() + "<br>");
document.write("Out:<br>" + devicesLIFO.pop() + "<br>");
document.write("Out:<br>" + devicesLIFO.pop() + "<br>");

// 15

var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
for (var i = 0; i < manufacturers.length; i++) {
    document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>");