document.addEventListener('DOMContentLoaded', () => {
  // Pizza Builder Elements
  const builderForm = document.getElementById('pizza-builder-form');
  if (!builderForm) return;

  const sizeSelect = document.getElementById('builder-size');
  const crustSelect = document.getElementById('builder-crust');
  const cheeseSelect = document.getElementById('builder-cheese');
  const sauceSelect = document.getElementById('builder-sauce');
  const toppingInputs = document.querySelectorAll('.topping-checkbox');
  const toppingButtons = document.querySelectorAll('.topping-option-btn');

  // Display Output Elements
  const priceDisplay = document.getElementById('builder-price-display');
  const calorieDisplay = document.getElementById('builder-calorie-display');
  const timeDisplay = document.getElementById('builder-time-display');
  const selectedToppingsList = document.getElementById('builder-selected-list');

  // Event Listeners
  if (sizeSelect) sizeSelect.addEventListener('change', updatePizzaBuilder);
  if (crustSelect) crustSelect.addEventListener('change', updatePizzaBuilder);
  if (cheeseSelect) cheeseSelect.addEventListener('change', updatePizzaBuilder);
  if (sauceSelect) sauceSelect.addEventListener('change', updatePizzaBuilder);

  toppingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const checkbox = btn.querySelector('input[type="checkbox"]');
      if (checkbox) {
        checkbox.checked = !checkbox.checked;
        btn.classList.toggle('active', checkbox.checked);
        
        // Toggle corresponding visual layer
        const toppingId = checkbox.value;
        const visualLayer = document.getElementById(`layer-${toppingId}`);
        if (visualLayer) {
          if (checkbox.checked) {
            visualLayer.classList.add('active');
          } else {
            visualLayer.classList.remove('active');
          }
        }
        updatePizzaBuilder();
      }
    });
  });

  // Calculate current settings
  function updatePizzaBuilder() {
    let totalPrice = 0.00;
    let totalCalories = 0;
    let prepTime = 10; // base time in mins

    // 1. Size Pricing & Base Calories
    const size = sizeSelect ? sizeSelect.value : 'medium';
    let toppingCost = 1.25;
    
    if (size === 'small') {
      totalPrice += 8.99;
      totalCalories += 600;
      toppingCost = 0.75;
      prepTime += 0;
    } else if (size === 'large') {
      totalPrice += 16.99;
      totalCalories += 1400;
      toppingCost = 1.75;
      prepTime += 4;
    } else { // medium
      totalPrice += 12.99;
      totalCalories += 1000;
      toppingCost = 1.25;
      prepTime += 2;
    }

    // 2. Crust Modifier
    const crust = crustSelect ? crustSelect.value : 'thin';
    if (crust === 'thick') {
      totalPrice += 1.00;
      totalCalories += 250;
      prepTime += 2;
    } else if (crust === 'gluten-free') {
      totalPrice += 2.50;
      totalCalories += 100;
      prepTime += 3;
    }

    // 3. Cheese Modifier
    const cheese = cheeseSelect ? cheeseSelect.value : 'normal';
    if (cheese === 'double') {
      totalPrice += 1.50;
      totalCalories += 300;
      prepTime += 1;
    } else if (cheese === 'vegan') {
      totalPrice += 2.00;
      totalCalories += 150;
    }

    // 4. Sauce Modifier
    const sauce = sauceSelect ? sauceSelect.value : 'marinara';
    if (sauce === 'bbq') {
      totalCalories += 80;
    } else if (sauce === 'garlic-cream') {
      totalCalories += 150;
      totalPrice += 0.50;
    }

    // 5. Toppings cost
    const selectedToppingNames = [];
    toppingInputs.forEach(input => {
      if (input.checked) {
        totalPrice += toppingCost;
        // Estimate topping calorie contribution
        const caloriesMap = {
          pepperoni: 120,
          mushrooms: 15,
          olives: 25,
          basil: 5,
          peppers: 15,
          onions: 15,
          chicken: 90,
          jalapenos: 10
        };
        totalCalories += (caloriesMap[input.value] || 20);
        prepTime += 1.5;
        
        // Find visible label text
        const labelText = input.nextElementSibling ? input.nextElementSibling.textContent.trim() : input.value;
        selectedToppingNames.push(labelText);
      }
    });

    // Update Output displays
    if (priceDisplay) priceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    if (calorieDisplay) calorieDisplay.textContent = `${totalCalories} kcal`;
    if (timeDisplay) timeDisplay.textContent = `${Math.ceil(prepTime)} mins`;

    // Render active summary badges
    if (selectedToppingsList) {
      if (selectedToppingNames.length === 0) {
        selectedToppingsList.innerHTML = `<span class="text-muted fs-6">Cheese & Sauce only</span>`;
      } else {
        selectedToppingsList.innerHTML = selectedToppingNames.map(name => `
          <span class="badge bg-primary text-white me-2 mb-2 p-2 px-3 fs-6 rounded-pill">
            ${name}
          </span>
        `).join('');
      }
    }
  }

  // Initial trigger
  updatePizzaBuilder();
});
