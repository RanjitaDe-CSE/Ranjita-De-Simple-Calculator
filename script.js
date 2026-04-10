document.getElementById("operation").addEventListener("change", toggleInput);

function toggleInput() {
    let operation = document.getElementById("operation").value;
    let num2 = document.getElementById("num2");

    if (operation === "evenodd") {
        num2.style.display = "none";
    } else {
        num2.style.display = "block";
    }
}

function calculate() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operation = document.getElementById("operation").value;

    let result;

    // Even / Odd
    if (operation === "evenodd") {
        if (!Number.isInteger(num1)) {
            document.getElementById("result").textContent = "Enter a valid integer";
            return;
        }

        let evenOdd = num1 % 2 === 0 ? "Even" : "Odd";
        document.getElementById("result").textContent = evenOdd;
        return;
    }

    // Other operations
    if (operation === "add") {
        result = num1 + num2;
    } else if (operation === "sub") {
        result = num1 - num2;
    } else if (operation === "mul") {
        result = num1 * num2;
    } else if (operation === "div") {
        result = num2 === 0 ? "Cannot divide by 0" : num1 / num2;
    }

    document.getElementById("result").textContent = "Result: " + result;
}

function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("operation").value = "add";
    document.getElementById("result").textContent = "Result: ";

    document.getElementById("num2").style.display = "block";
}