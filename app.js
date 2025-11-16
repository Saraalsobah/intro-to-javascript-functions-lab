//Exercise 1: 

const maxOfTwoNumbers = (x, y) => {
    if (x >= y) {
        return x;
    } else {
        return y;
    }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(10, 8));


//Ex 2

const isAdult = age => {
    if (age >= 18) {
        return 'Adult'
    }
    else {
        return 'Minor'
    }
}

console.log('Exercise 2 Result:', isAdult(21));


//Ex 3

const isCharAVowel = letter => {
    if (letter === "a" || letter === "o" || letter === "u" || letter === "i" || letter === "e") {
        return true
    }
    else {
        return false
    }
}

console.log('Exercise 3 Result:', isCharAVowel("e"));

//Ex 4

const generateEmail = (name, domain) => {
    return name + "@" + domain
}

console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));


//Ex 5

const greetUser = (name, tod) => {
    return "Good " + tod + ", " + name + "!"
}

console.log('Exercise 5 Result:', greetUser("Sam", "morning"));


//Ex 6

const maxOfThree = (x, y, z) => {
    if (x >= y && x >= z) {
        return x;
    }
    else if (y >= x && y >= z) {
        return y;
    }
    else {
        return z
    }
}

console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));



//Ex 7

const calculateTip = (billAmt, tipP) => {
    return billAmt * (tipP / 100)
}

console.log('Exercise 7 Result:', calculateTip(50, 20));


//Ex 8

const convertTemperature = (temp, scale) => {
    if (scale === "C") {
        return (temp * 1.8) + 32
    }
    else {
        return (temp - 32) * 1.8
    }
}

console.log('Exercise 8 Result:', convertTemperature(32, "C"));



//Ex 9

const basicCalculator = (x, y, operation) => {
    if (operation === "add") {
        return x + y;
    }

    else if (operation === "subtract") {
        return x - y;
    }

    else if (operation === "multiply") {
        return x * y;
    }

    else if (operation === "divide") {
        return x / y;
    }
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));



//Ex 10

const calculateGrade = grade => {
    if (grade >= 90) {
        return 'A'
    }

    else if (grade >= 80) {
        return 'B'
    }

    else if (grade >= 70) {
        return 'C'
    }

    else if (grade >= 60) {
        return 'D'
    }

    else {
        return 'F'
    }
}

console.log('Exercise 10 Result:', calculateGrade(85));


//Ex 11
const createUsername = (fN, lN) => {
    let length = fN.length + lN.length
    return fN.slice(0, 3) + lN.slice(0, 3) + length
}

console.log('Exercise 11 Result:', createUsername("Samantha", "Green"));



//Ex12

function numArgs() {
    return arguments.length;
}

console.log('Exercise 12 Result:', numArgs(1, 2, 3, 4));
