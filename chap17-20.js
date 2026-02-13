// 1. 
let multiArray = [[]];

// 2.
let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

for(let i = 0; i < matrix.length; i++) {
    document.write(matrix[i].join(" ") + "<br>");
}

// 3. 1 to 10
for (let i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}

// 4. 
let tableNum = +prompt("Enter a number to show its multiplication table");
let tableLength = +prompt("Enter length multiplication table");

document.write(`Multiplication table of ${tableNum} <br> Length ${tableLength} <br><br>`);
for (let i = 1; i <= tableLength; i++) {
    document.write(`${tableNum} x ${i} = ${tableNum * i} <br>`);
}

// 5.
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    document.write(`Element at index ${i} is ${fruits[i]} <br>`);
}
// 6

// a. 1 to 15
let counting = [];
for (let i = 1; i <= 15; i++) counting.push(i);
document.write("Counting: " + counting.join(", ") + "<br>");

// b. 10 to 1
let reverse = [];
for (let i = 10; i >= 1; i--) reverse.push(i);
document.write("Reverse counting: " + reverse.join(", ") + "<br>");

// c. 0 to 20
let even = [];
for (let i = 0; i <= 20; i += 2) even.push(i);
document.write("Even: " + even.join(", ") + "<br>");

// d.1 to 19
let odd = [];
for (let i = 1; i <= 19; i += 2) odd.push(i);
document.write("Odd: " + odd.join(", ") + "<br>");

// e.2k to 20k
let series = [];
for (let i = 2; i <= 20; i += 2) series.push(i + "k");
document.write("Series: " + series.join(", ") + "<br>");


// 7.
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
let index = A.indexOf(userInput);

if (index !== -1) {
    document.write(`${userInput} is <b>available</b> at index ${index} in our bakery`);
} else {
    document.write(`We are sorry. ${userInput} is <b>not available</b> in our bakery`);
}

// 8 & 9.
let numbers = [24, 53, 78, 91, 12];
let max = Math.max(numbers);
let min = Math.min(numbers);

document.write("<br>Array items: " + numbers);
document.write("<br>The largest number is " + max);
document.write("<br>The smallest number is " + min + "<br>");

// 10. Multiples of 5 ranging 1 to 100
let multiples = [];
for (let i = 5; i <= 100; i += 5) {
    multiples.push(i);
}
document.write(multiples.join(", "));