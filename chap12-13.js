// 1

let input = prompt("Enter a character:");

if (input.length === 1) {
    let code = input.charCodeAt(0);

    if (code >= 48 && code <= 57) {
        console.log("It is a Number.");
    }
    else if (code >= 65 && code <= 90) {
        console.log("It is an Uppercase Letter.");
    }
    else if (code >= 97 && code <= 122) {
        console.log("It is a Lowercase Letter.");
    }
    else {
        console.log("It is a special character.");
    }
} else {
    console.log("Please enter only a single character.");
}


// 2

let num1 = parseInt(+prompt("Enter first integer:"));
let num2 = parseInt(+prompt("Enter second integer:"));

if (num1 > num2) {
    alert(num1 + " is larger.");
} else if (num2 > num1) {
    alert(num2 + " is larger.");
} else {
    alert("Both integers are equal.");
}

// 3

let number = Number(+prompt("Enter a number:"));

if (number > 0) {
    alert("The number is positive.");
} else if (number < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}

// 4

let char = prompt("Enter a single character:").toLowerCase();

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    alert(true);
} else {
    alert(false);
}

// 5

let correctPassword = "mySecurePassword123";
let userPassword = +prompt("Please enter your password:");

if (!userPassword) {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password.");
} else {
    alert("Incorrect password");
}

// 6


var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}


// 7

let time = Number(+prompt("Enter time in 24-hour format (e.g., 1900):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} else {
    alert("Invalid time format.");
}


 