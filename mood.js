// Mood filter for the menu. Tapping a mood highlights the dishes that suit it.
// Loads before language.js so the English dish names are read before translation.
const moodTags = {
  "Crispy Onion Pakkoda": "quick",
  "Medu Vada": "quick",
  "Paruppu Vada": "quick",
  "Samosa": "quick",
  "Idli": "quick light",
  "Appam": "light",
  "Poori": "hungry",
  "Tomato Rice": "hungry",
  "Mini Meal": "hungry",
  "Full Lunch": "hungry",
  "Curd Rice": "light",
  "Tea": "quick light",
  "Coffee": "quick light",
  "Boost": "light",
  "Horlicks": "light",
  "Cool Drinks": "quick"
};

const menuGrid = document.querySelector(".menu-grid");
const moodButtons = [...document.querySelectorAll("[data-mood-filter]")];

// Tag each dish: the name in <strong> when present, otherwise the item's own text.
for (const item of menuGrid.querySelectorAll("li")) {
  const label = (item.querySelector("strong") || item).textContent.trim();
  if (moodTags[label]) item.dataset.mood = moodTags[label];
}

function applyMood(mood) {
  for (const button of moodButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.moodFilter === mood));
  }
  const filtering = mood !== "all";
  menuGrid.classList.toggle("is-filtering", filtering);
  for (const item of menuGrid.querySelectorAll("[data-mood]")) {
    const tags = item.dataset.mood.split(" ");
    item.classList.toggle("is-match", filtering && tags.includes(mood));
  }
}

for (const button of moodButtons) {
  button.addEventListener("click", () => applyMood(button.dataset.moodFilter));
}
applyMood("all");
