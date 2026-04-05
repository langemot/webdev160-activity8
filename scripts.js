// =============================================
// Part A: Quote API Integration
// =============================================

const btn = document.getElementById("new-quote-btn");
const loading = document.getElementById("loading");
const quoteDisplay = document.getElementById("quote-display");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const errorDisplay = document.getElementById("error-display");
const errorMessage = document.getElementById("error-message");

async function fetchQuote() {
  showLoading();

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Network response was not ok: " + response.status);
    }

    const data = await response.json();
    displayQuote(data.quote, data.author);

  } catch (error) {
    showError("Failed to load quote. Check your connection and try again.");
    console.log("Error fetching quote:", error);
  }
}

// =============================================
// Part B: Quote Display Functions
// =============================================

function displayQuote(text, author) {
  loading.classList.add("hidden");
  errorDisplay.classList.add("hidden");

  quoteText.textContent = `"${text}"`;
  quoteAuthor.textContent = `— ${author}`;

  // Trigger fade-in by resetting animation
  quoteDisplay.classList.add("hidden");
  void quoteDisplay.offsetWidth; // reflow trick to restart animation
  quoteDisplay.classList.remove("hidden");
}

function showLoading() {
  quoteDisplay.classList.add("hidden");
  errorDisplay.classList.add("hidden");
  loading.classList.remove("hidden");
}

function showError(message) {
  loading.classList.add("hidden");
  quoteDisplay.classList.add("hidden");
  errorMessage.textContent = message;
  errorDisplay.classList.remove("hidden");
}

btn.addEventListener("click", fetchQuote);