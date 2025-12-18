const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.textContent);
    });
});

// Handle keyboard input
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", "."].includes(key)
    ) {
        handleInput(key);
    } else if (key === "Enter") {
        calculateResult();
    } else if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    } else if (key === "Escape") {
        clearDisplay();
    }
});

// Input handler
function handleInput(value) {
    if (value === "C") {
        clearDisplay();
    } else if (value === "=") {
        calculateResult();
    } else {
        currentInput += value;
        updateDisplay();
    }
}

// Update display
function updateDisplay() {
    display.value = currentInput;
}

// Clear display
function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

// Calculate result with error handling
function calculateResult() {
    try {
        if (currentInput === "") return;

        const result = eval(currentInput);

        if (!isFinite(result)) {
            throw new Error("Math Error");
        }

        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = "Error";
        currentInput = "";
    }
}
