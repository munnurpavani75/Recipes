const recipes = [
    {
        name: "Creamy Pasta",
        image: "assets/JPG File.jpg",
        ingredients: ["Pasta", "Cream", "Garlic", "Cheese"],
        steps: [
            "Boil pasta",
            "Cook garlic",
            "Add cream and cheese",
            "Mix and serve"
        ]
    },
    {
        name: "Veg Pizza",
        image: "assets/AVIF File.avif",
        ingredients: ["Base", "Sauce", "Vegetables", "Cheese"],
        steps: [
            "Prepare base",
            "Add toppings",
            "Bake for 15 minutes"
        ]
    },
    {
        name: "Pancakes",
        image: "assets/PAN.jpg",
        ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
        steps: [
            "Mix ingredients",
            "Heat pan",
            "Cook until golden"
        ]
    },
    {
        name: "Fresh Salad",
        image: "assets/salad.jpg",
        ingredients: ["Lettuce", "Tomato", "Cucumber", "Olive oil"],
        steps: [
            "Chop vegetables",
            "Mix together",
            "Serve fresh"
        ]
    },
    {
        name: "Grilled Sandwich",
        image: "assets/sandwich.jpg",
        ingredients: ["Bread", "Cheese", "Vegetables"],
        steps: [
            "Prepare filling",
            "Grill sandwich",
            "Serve hot"
        ]
    }
];

const container = document.getElementById("recipe-container");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

function displayRecipes(list) {
    container.innerHTML = "";
    list.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${recipe.image}">
            <h3>${recipe.name}</h3>
            <button>View Recipe</button>
        `;
        card.querySelector("button").onclick = () => openModal(recipe);
        container.appendChild(card);
    });
}

function openModal(recipe) {
    document.getElementById("modal-title").textContent = recipe.name;

    const ing = document.getElementById("modal-ingredients");
    const steps = document.getElementById("modal-steps");

    ing.innerHTML = "";
    steps.innerHTML = "";

    recipe.ingredients.forEach(i => {
        ing.innerHTML += `<li>${i}</li>`;
    });

    recipe.steps.forEach(s => {
        steps.innerHTML += `<li>${s}</li>`;
    });

    modal.classList.remove("hidden");
}

closeBtn.onclick = () => modal.classList.add("hidden");

document.getElementById("search").addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    const filtered = recipes.filter(r =>
        r.name.toLowerCase().includes(value)
    );
    displayRecipes(filtered);
});

displayRecipes(recipes);
