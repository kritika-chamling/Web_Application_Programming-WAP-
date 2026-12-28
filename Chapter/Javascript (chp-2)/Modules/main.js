// Import the tools we made in the other file
import getFinalTotal, { calculateTax } from './calculation.js';

const btn = document.getElementById("calcBtn");
const priceInput = document.getElementById("priceInput");
const resultBox = document.getElementById("resultBox");
const taxDisplay = document.getElementById("taxDisplay");
const totalDisplay = document.getElementById("totalDisplay");

btn.addEventListener("click", () => {
    // 1. Get the value from user
    const price = parseFloat(priceInput.value);

    if (!price) {
        alert("Please enter a valid number!");
        return;
    }

    // 2. Use the Imported Functions
    const taxAmount = calculateTax(price);
    const finalTotal = getFinalTotal(price);

    // 3. Update the UI
    taxDisplay.innerText = "$" + taxAmount.toFixed(2);
    totalDisplay.innerText = "$" + finalTotal.toFixed(2);
    
    // Show the result box
    resultBox.classList.remove("hidden");
});