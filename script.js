
const category = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertButton = document.getElementById("convertButton");
const clearButton = document.getElementById("clearButton");
const result = document.getElementById("result");

// Available units
const units = {
    length: ["Meter", "Kilometer"],
    weight: ["Kilogram", "Gram"],
    temperature: ["Celsius", "Fahrenheit"]
};

// Update unit dropdowns
function updateUnits() {
    const selectedCategory = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selectedCategory].forEach(unit => {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });
}

// Convert values
function convert() {
    const value = Number(inputValue.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid number!";
        return;
    }

    let answer;

    if (from === to) {
        answer = value;
    }

    // Length conversion
    else if (from === "Meter" && to === "Kilometer") {
        answer = value / 1000;
    }
    else if (from === "Kilometer" && to === "Meter") {
        answer = value * 1000;
    }

    // Weight conversion
    else if (from === "Kilogram" && to === "Gram") {
        answer = value * 1000;
    }
    else if (from === "Gram" && to === "Kilogram") {
        answer = value / 1000;
    }

    // Temperature conversion
    else if (from === "Celsius" && to === "Fahrenheit") {
        answer = (value * 9 / 5) + 32;
    }
    else if (from === "Fahrenheit" && to === "Celsius") {
        answer = (value - 32) * 5 / 9;
    }

    result.textContent = `Result: ${Number(answer.toFixed(4))} ${to}`;
}

// Button events
convertButton.addEventListener("click", convert);

category.addEventListener("change", updateUnits);

// Clear everything
clearButton.addEventListener("click", function() {
    inputValue.value = "";
    result.textContent = "Result will appear here";
    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 0;
});

// Load default units
updateUnits();
