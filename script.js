function insertValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0, -1);
}

function calculate() {
    let input = document.getElementById("display").value;

    let operator;

    // detect operator
    if (input.includes("+")) operator = "+";
    else if (input.includes("-")) operator = "-";
    else if (input.includes("*")) operator = "*";
    else if (input.includes("/")) operator = "/";

    // safety check (no operator found)
    if (!operator) {
        document.getElementById("display").value = "Error";
        return;
    }

    // split into two numbers
    let [a, b] = input.split(operator);

    // convert to numbers
    a = Number(a);
    b = Number(b);

    // handle invalid numbers
    if (isNaN(a) || isNaN(b)) {
        document.getElementById("display").value = "Error";
        return;
    }

    let result;

    // calculate manually
    if (operator === "+") result = a + b;
    if (operator === "-") result = a - b;
    if (operator === "*") result = a * b;
    if (operator === "/") result = a / b;

    document.getElementById("display").value = result;
}