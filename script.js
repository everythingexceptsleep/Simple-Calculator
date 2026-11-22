// Simple Calculator

let display = document.getElementById("display");
let topLine = document.getElementById("topLine");

let firstNumber = "";
let operator = "";
let newNumber = false;   // true means next digit will start a new number


function addNumber(num) {
    if (display.value == "0" || newNumber == true) {
        display.value = num;
        newNumber = false;
    } else {
        if (display.value.length >= 15) {
            return;   // too long
        }
        display.value = display.value + num;
    }
}

function addDot() {
    if (newNumber == true) {
        display.value = "0.";
        newNumber = false;
        return;
    }
    // only one dot in a number
    if (display.value.includes(".")) {
        return;
    }
    display.value = display.value + ".";
}

// changes * and / to the signs shown on buttons
function getSymbol(op) {
    if (op == "*") return "×";
    if (op == "/") return "÷";
    return op;
}

function chooseOperator(op) {
    if (display.value == "Error") {
        return;
    }

    // if there is already a sum like 5 + 3 and user presses another operator, solve it first
    if (operator != "" && newNumber == false) {
        calculate();
        if (display.value == "Error") {
            return;
        }
    }

    firstNumber = display.value;
    operator = op;
    newNumber = true;
    topLine.innerHTML = firstNumber + " " + getSymbol(op);
}

function calculate() {
    if (operator == "") {
        return;
    }

    let a = parseFloat(firstNumber);
    let b = parseFloat(display.value);
    let result = 0;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b == 0) {
                display.value = "Error";
                topLine.innerHTML = "Cannot divide by zero";
                operator = "";
                newNumber = true;
                return;
            }
            result = a / b;
            break;
    }

    // to fix answers like 0.1 + 0.2 = 0.30000000000000004
    result = parseFloat(result.toFixed(8));

    topLine.innerHTML = firstNumber + " " + getSymbol(operator) + " " + display.value + " =";
    display.value = result;
    operator = "";
    newNumber = true;
}

function clearAll() {
    display.value = "0";
    topLine.innerHTML = "";
    firstNumber = "";
    operator = "";
    newNumber = false;
}

function deleteLast() {
    if (newNumber == true || display.value == "Error") {
        return;
    }
    if (display.value.length == 1) {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}
