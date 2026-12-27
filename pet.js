// Testing connected in console
// console.log("Connected!")

// Storing document selections in variables outside of function so function can work quicker, to avoid repeatly searching the DOM
const petType = document.getElementById("petType");
const petAge = document.getElementById("petAge");
const coverageLevel = document.getElementById("coverageLevel");
const resultElement = document.getElementById("result");

// Fetch values from HTML inputs
function calculateInsurance() {
    const selectedPet = petType.value;
    // Parses a value as a string and returns an integer or 0.  
    const selectedAge = parseInt(petAge.value) || 0;
    const selectedCoverage = coverageLevel.value;

    // Base price for pet type
    let basePrice = 10; // Default for cat as first on list
    if (selectedPet === "dog") { // Must match dog
        basePrice = 15;
    } else if (selectedPet === "rabbit") { // Must match rabbit
        basePrice = 5;
    }

    // Price multipliers for coverage, stored in LET as value will change with type of cover, cover operators total match
    let multiplier = 1.5;

    if (selectedCoverage === "health") {
        multiplier = 2;
    } else if (selectedCoverage === "premium") {
        multiplier = 2.5;
    }

    // Cover increase for age of pet
    const ageCost = selectedAge * 0.5;

    // Total cost calculated and stored
    const totalCost = basePrice * multiplier + ageCost;

    // Display result in HTML
    resultElement.textContent = `Estimated Cost: $${totalCost} per month`;
}