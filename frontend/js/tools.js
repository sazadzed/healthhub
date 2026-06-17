/**
 * HealthHub - Health Tools page logic
 * Implements BMI and Calorie calculators with input validation and animations.
 */

function initTools() {
    if (window._toolsInitialized) return;
    window._toolsInitialized = true;

    // --- DOM Elements ---
    const bmiForm = document.getElementById('bmi-form');
    const bmiResultCard = document.getElementById('bmi-result-card');
    const bmiWeightInput = document.getElementById('bmi-weight');
    const bmiHeightInput = document.getElementById('bmi-height');
    const bmiValSpan = document.getElementById('bmi-val');
    const bmiCatSpan = document.getElementById('bmi-cat');
    const bmiPointer = document.getElementById('bmi-bar-pointer');
    const bmiSuggestion = document.getElementById('bmi-suggestion');

    const calorieForm = document.getElementById('calorie-form');
    const calorieResultCard = document.getElementById('calorie-result-card');
    const calorieAgeInput = document.getElementById('calorie-age');
    const calorieGenderSelect = document.getElementById('calorie-gender');
    const calorieWeightInput = document.getElementById('calorie-weight');
    const calorieHeightInput = document.getElementById('calorie-height');
    const calorieActivitySelect = document.getElementById('calorie-activity');
    const calorieValSpan = document.getElementById('calorie-val');
    const calorieLoseMildSpan = document.getElementById('calorie-lose-mild');
    const calorieLoseSpan = document.getElementById('calorie-lose');
    const calorieGainSpan = document.getElementById('calorie-gain');

    if (!bmiForm && !calorieForm) {
        return; // Not on the health tools page
    }

    // --- Helper to show result cards with smooth CSS transitions ---
    function showResultCard(card) {
        card.classList.remove('hidden');
        // Small delay allowing JSDOM and browsers to register display block before animating opacity & transform
        setTimeout(() => {
            card.classList.add('animate-show');
        }, 20);
    }

    // --- Helper to clear error state on user input ---
    function setupErrorClearing(inputs) {
        inputs.forEach(input => {
            const clearError = () => input.classList.remove('error', 'is-invalid');
            input.addEventListener('input', clearError);
            input.addEventListener('change', clearError);
        });
    }

    // --- BMI Calculator Implementation ---
    if (bmiForm) {
        setupErrorClearing([bmiWeightInput, bmiHeightInput]);

        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const weight = parseFloat(bmiWeightInput.value);
            const height = parseFloat(bmiHeightInput.value);
            let isValid = true;

            // Validate Weight
            if (isNaN(weight) || weight < 10 || weight > 300) {
                bmiWeightInput.classList.add('error');
                isValid = false;
            } else {
                bmiWeightInput.classList.remove('error');
            }

            // Validate Height
            if (isNaN(height) || height < 50 || height > 250) {
                bmiHeightInput.classList.add('error');
                isValid = false;
            } else {
                bmiHeightInput.classList.remove('error');
            }

            if (!isValid) return;

            // Calculate BMI (height in cm -> meters)
            const heightM = height / 100;
            const bmiRaw = weight / (heightM * heightM);
            // Display value is rounded to 1 decimal place
            const bmi = parseFloat(bmiRaw.toFixed(1));

            // Classifications and Suggestions
            let category = '';
            let suggestion = '';
            if (bmiRaw < 18.5) {
                category = 'Underweight';
                suggestion = 'Focus on nutrient-dense foods and strength training.';
            } else if (bmiRaw < 25) {
                category = 'Normal weight';
                suggestion = 'Maintain your active lifestyle and balanced diet.';
            } else if (bmiRaw < 30) {
                category = 'Overweight';
                suggestion = 'Incorporate more physical activity and monitor portion sizes.';
            } else {
                category = 'Obese';
                suggestion = 'Consult with a healthcare provider for personalized guidance.';
            }

            // Update UI elements
            bmiValSpan.textContent = bmi.toFixed(1);
            bmiCatSpan.textContent = category;
            bmiSuggestion.textContent = suggestion;

            // Piecewise linear mapping to gauge bar pointer left-percentage style
            // Use the precise (unrounded) BMI so the pointer reflects the true value.
            let leftPercent = 0;
            if (bmiRaw < 15) {
                leftPercent = 0;
            } else if (bmiRaw < 18.5) {
                // Underweight range (15 to 18.5) maps to 0% to 25%
                leftPercent = ((bmiRaw - 15) / 3.5) * 25;
            } else if (bmiRaw < 25) {
                // Normal weight range (18.5 to 25) maps to 25% to 50%
                leftPercent = 25 + ((bmiRaw - 18.5) / 6.5) * 25;
            } else if (bmiRaw < 30) {
                // Overweight range (25 to 30) maps to 50% to 75%
                leftPercent = 50 + ((bmiRaw - 25) / 5) * 25;
            } else if (bmiRaw <= 40) {
                // Obese range (30 to 40) maps to 75% to 100%
                leftPercent = 75 + ((bmiRaw - 30) / 10) * 25;
            } else {
                leftPercent = 100;
            }

            bmiPointer.style.left = `${leftPercent}%`;

            // Display results dynamically
            showResultCard(bmiResultCard);
        });
    }

    // --- Calorie Calculator Implementation ---
    if (calorieForm) {
        setupErrorClearing([calorieAgeInput, calorieGenderSelect, calorieWeightInput, calorieHeightInput, calorieActivitySelect]);

        calorieForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const age = parseInt(calorieAgeInput.value, 10);
            const gender = calorieGenderSelect.value;
            const weight = parseFloat(calorieWeightInput.value);
            const height = parseFloat(calorieHeightInput.value);
            const activity = parseFloat(calorieActivitySelect.value);
            let isValid = true;

            // Validate Age
            if (isNaN(age) || age < 15 || age > 100) {
                calorieAgeInput.classList.add('error');
                isValid = false;
            } else {
                calorieAgeInput.classList.remove('error');
            }

            // Validate Gender
            if (!gender) {
                calorieGenderSelect.classList.add('error');
                isValid = false;
            } else {
                calorieGenderSelect.classList.remove('error');
            }

            // Validate Weight
            if (isNaN(weight) || weight < 30 || weight > 200) {
                calorieWeightInput.classList.add('error');
                isValid = false;
            } else {
                calorieWeightInput.classList.remove('error');
            }

            // Validate Height
            if (isNaN(height) || height < 100 || height > 250) {
                calorieHeightInput.classList.add('error');
                isValid = false;
            } else {
                calorieHeightInput.classList.remove('error');
            }

            // Validate Activity Factor
            if (isNaN(activity)) {
                calorieActivitySelect.classList.add('error');
                isValid = false;
            } else {
                calorieActivitySelect.classList.remove('error');
            }

            if (!isValid) return;

            // Mifflin-St Jeor Formula for BMR
            let bmr = 0;
            if (gender === 'male') {
                bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
            } else {
                bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
            }

            // Total Daily Energy Expenditure (TDEE) / Maintenance
            const tdee = Math.round(bmr * activity);

            // Calorie Scenarios
            const mildLoss = Math.round(tdee - 250);
            const loss = Math.round(tdee - 500);
            const gain = Math.round(tdee + 500);

            // Update UI elements
            calorieValSpan.textContent = tdee;
            calorieLoseMildSpan.textContent = mildLoss;
            calorieLoseSpan.textContent = loss;
            calorieGainSpan.textContent = gain;

            // Display results dynamically
            showResultCard(calorieResultCard);
        });
    }
}

// JSDOM-safe initialization pattern
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTools);
} else {
    initTools();
}
