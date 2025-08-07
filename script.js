const apiKey = "REDACTED_FOR_SECURITY";
const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const toggleTheme = document.getElementById("toggleTheme");

// Fetch news articles based on a search query
async function fetchNews(query = "india") {
  const url = `https://newsapi.org/v2/everything?q=${query}&pageSize=12&sortBy=publishedAt&language=en&apiKey=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    displayNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<p>Error fetching news. Try again later.</p>";
  }
}

// Display the news articles on the page
function displayNews(articles) {
  newsContainer.innerHTML = "";
  if (articles.length === 0) {
    newsContainer.innerHTML = "<p>No articles found.</p>";
    return;
  }

  articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" alt="News Image" />
      <h3>${article.title}</h3>
      <p>${article.description || "No description available."}</p>
      <a href="${article.url}" target="_blank">Read More</a>
    `;
    newsContainer.appendChild(card);
  });
}

// Event listener for search
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim() || "india";
  fetchNews(query);
});

// Event listener for category dropdown
categorySelect.addEventListener("change", () => {
  const topic = categorySelect.value || "india";
  fetchNews(topic);
});

// Event listener for theme toggle
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Initial load
fetchNews("india");
