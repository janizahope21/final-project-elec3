const adviceText = document.getElementById("adviceText");
const randomBtn = document.getElementById("randomBtn");
const saveBtn = document.getElementById("saveBtn");
const copyBtn = document.getElementById("copyBtn");
const statusMsg = document.getElementById("statusMsg");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResults = document.getElementById("searchResults");

const favoritesList = document.getElementById("favoritesList");
const clearFavoritesBtn = document.getElementById("clearFavorites");

let currentAdvice = "";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// ✅ Fetch random advice
async function fetchRandomAdvice() {
  try {
    statusMsg.textContent = "Loading advice...";
    adviceText.classList.remove("fade");

    const res = await fetch("https://api.adviceslip.com/advice", { cache: "no-cache" });
    const data = await res.json();

    currentAdvice = data.slip.advice;
    adviceText.textContent = `"${currentAdvice}"`;

    statusMsg.textContent = "";
  } catch (err) {
    console.error(err);
    statusMsg.textContent = "❌ Failed to fetch advice.";
  }
}

// ✅ Save to favorites
function saveFavorite(advice) {
  if (!advice) return;

  if (favorites.includes(advice)) {
    statusMsg.textContent = "⭐ Already saved!";
    return;
  }

  favorites.push(advice);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderFavorites();

  statusMsg.textContent = "✅ Saved to favorites!";
}

// ✅ Copy advice
async function copyAdvice() {
  if (!currentAdvice) return;

  await navigator.clipboard.writeText(currentAdvice);
  statusMsg.textContent = "📋 Copied to clipboard!";
}

// ✅ Search advice
async function searchAdvice(query) {
  if (!query) return;

  searchResults.innerHTML = "<p>Searching...</p>";

  try {
    const res = await fetch(`https://api.adviceslip.com/advice/search/${query}`, { cache: "no-cache" });
    const data = await res.json();

    if (data.message) {
      searchResults.innerHTML = `<p>No results found for "<strong>${query}</strong>".</p>`;
      return;
    }

    renderSearchResults(data.slips);
  } catch (err) {
    console.error(err);
    searchResults.innerHTML = "<p style='color:red;'>❌ Search failed.</p>";
  }
}

// ✅ Render search results
function renderSearchResults(slips) {
  searchResults.innerHTML = "";

  slips.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("result-item");

    div.innerHTML = `
      <p>"${item.advice}"</p>
      <small>ID: ${item.id}</small>
      <button>Save</button>
    `;

    div.querySelector("button").addEventListener("click", () => saveFavorite(item.advice));
    searchResults.appendChild(div);
  });
}

// ✅ Render favorites
function renderFavorites() {
  favoritesList.innerHTML = "";

  if (favorites.length === 0) {
    favoritesList.innerHTML = "<p>No favorites yet.</p>";
    return;
  }

  favorites.forEach((advice, index) => {
    const div = document.createElement("div");
    div.classList.add("result-item");

    div.innerHTML = `
      <p>"${advice}"</p>
      <button style="background:#e74c3c;">Remove</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      favorites.splice(index, 1);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      renderFavorites();
    });

    favoritesList.appendChild(div);
  });
}

// ✅ Clear favorites
clearFavoritesBtn.addEventListener("click", () => {
  if (!confirm("Clear all favorites?")) return;

  favorites = [];
  localStorage.removeItem("favorites");
  renderFavorites();
  statusMsg.textContent = "🗑 Favorites cleared!";
});

// Events
randomBtn.addEventListener("click", fetchRandomAdvice);
saveBtn.addEventListener("click", () => saveFavorite(currentAdvice));
copyBtn.addEventListener("click", copyAdvice);

searchBtn.addEventListener("click", () => searchAdvice(searchInput.value.trim()));
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchAdvice(searchInput.value.trim());
});

// Initial render
renderFavorites();
fetchRandomAdvice();
