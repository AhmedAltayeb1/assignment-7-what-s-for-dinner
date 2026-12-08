var recipes = [
  {
    title: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
    difficulty: "Easy",
    cuisine: "American",
    rating: "4.7",
    reviews: "412",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub over the pork.",
      "Put pork in the slow cooker with apple cider vinegar and water.",
      "Cook on low for 8 hours or high for 4 hours.",
      "Remove the pork and shred it with two forks.",
      "Return pork to the slow cooker and mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
    ],
    nutrition: [
      { name: "Calories", value: "620 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "48g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "52g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "22g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "3g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "1180mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },

  {
    title: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    difficulty: "Medium",
    cuisine: "French",
    rating: "4.8",
    reviews: "286",
    prepTime: "20 min",
    cookTime: "65 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition: [
      { name: "Calories", value: "380 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "18g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "36g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "18g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "4g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "980mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },

  {
    title: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=80",
    difficulty: "Easy",
    cuisine: "Japanese",
    rating: "—",
    reviews: "0",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    extendedTime: false,
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    nutrition: [
      { name: "Calories", value: "540 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "42g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "58g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "14g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "4g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "1240mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },

  {
    title: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: "4.8",
    reviews: "248",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa and cook it according to the package directions.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: [
      { name: "Calories", value: "480 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "18g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "58g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "20g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "10g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "540mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },

  {
    title: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
    difficulty: "Medium",
    cuisine: "Italian",
    rating: "—",
    reviews: "0",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    extendedTime: true,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Prepare the pizza dough and let it rest before using.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    nutrition: [
      { name: "Calories", value: "580 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "24g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "68g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "22g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "4g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "920mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },

  {
    title: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: "—",
    reviews: "0",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: [
      { name: "Calories", value: "320 kcal", icon: "fa-fire", color: "bg-warning-subtle text-warning" },
      { name: "Protein", value: "12g", icon: "fa-dumbbell", color: "bg-primary-subtle text-primary" },
      { name: "Carbohydrates", value: "18g", icon: "fa-wheat-awn", color: "bg-warning-subtle text-warning" },
      { name: "Fat", value: "22g", icon: "fa-droplet", color: "bg-danger-subtle text-danger" },
      { name: "Fiber", value: "3g", icon: "fa-seedling", color: "bg-success-subtle text-success" },
      { name: "Sodium", value: "680mg", icon: "fa-cube", color: "bg-danger-subtle text-danger" }
    ],
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  }
];

var currentRecipe = 0;

function showRecipe() {
  var recipe = recipes[currentRecipe];

  document.getElementById("recipeName").innerText = recipe.title;
  document.getElementById("recipeDescription").innerText = recipe.description;
  document.getElementById("recipeImage").src = recipe.image;
  document.getElementById("recipeImage").alt = recipe.title;
  document.getElementById("recipeDifficulty").innerText = recipe.difficulty;
  document.getElementById("recipeCuisine").innerText = recipe.cuisine;
  document.getElementById("recipeRating").innerText = recipe.rating;
  document.getElementById("reviewCount").innerText = recipe.reviews;
  document.getElementById("prepTime").innerText = recipe.prepTime;
  document.getElementById("cookTime").innerText = recipe.cookTime;
  document.getElementById("servings").innerText = recipe.servings;

  if (recipe.extendedTime) {
    document.getElementById("recipeAlert").style.display = "flex";
  } else {
    document.getElementById("recipeAlert").style.display = "none";
  }

  var ingredientsHTML = '<div class="ingredients-box">';

  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML += `
      <div class="ingredient-row">
        <span class="ingredient-number">${i + 1}</span>
        <span>${recipe.ingredients[i]}</span>
      </div>`;
  }

  ingredientsHTML += "</div>";
  document.getElementById("ingredients-pane").innerHTML = ingredientsHTML;

  var instructionsHTML = '<div class="instructions-box">';

  for (var j = 0; j < recipe.instructions.length; j++) {
    instructionsHTML += `
      <div class="instruction-row">
        <span class="instruction-number">${j + 1}</span>
        <span>${recipe.instructions[j]}</span>
      </div>`;
  }

  instructionsHTML += "</div>";
  document.getElementById("instructions-pane").innerHTML = instructionsHTML;

  var nutritionHTML = '<div class="row g-3">';

  for (var k = 0; k < recipe.nutrition.length; k++) {
    var item = recipe.nutrition[k];

    nutritionHTML += `
      <div class="col-12 col-sm-6">
        <div class="nutrition-card">
          <div class="nutrition-label">
            <span class="nutrition-icon ${item.color}">
              <i class="fa-solid ${item.icon}"></i>
            </span>
            <span>${item.name}</span>
          </div>
          <span class="nutrition-value">${item.value}</span>
        </div>
      </div>`;
  }

  nutritionHTML += "</div>";
  document.getElementById("nutrition-pane").innerHTML = nutritionHTML;

  var tipsHTML = '<div class="d-flex flex-column gap-3">';

  for (var m = 0; m < recipe.tips.length; m++) {
    tipsHTML += `
      <div class="tip-card">
        <i class="fa-solid fa-circle-check"></i>
        ${recipe.tips[m]}
      </div>`;
  }

  tipsHTML += "</div>";
  document.getElementById("tips-pane").innerHTML = tipsHTML;
}

showRecipe();

document.getElementById("tryAnotherRecipe").onclick = function () {
  currentRecipe++;

  if (currentRecipe === recipes.length) {
    currentRecipe = 0;
  }

  showRecipe();
};