const API_URL = "https://nova-news-backend-lvst.onrender.com";

const newsContainer = document.getElementById("news");
const statusText = document.getElementById("status");

async function loadNews(category = "general") {
  statusText.textContent = "Loading the latest news...";
  newsContainer.replaceChildren();

  try {
    const response = await fetch(
      `${API_URL}/api/news?category=${encodeURIComponent(category)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Could not load news.");
    }

    if (!data.articles || data.articles.length === 0) {
      statusText.textContent = "No articles found for this category.";
      return;
    }

    statusText.textContent = `${data.articles.length} articles loaded`;

    data.articles.forEach(article => {
      const card = document.createElement("article");
      card.className = "news-card";

      const image = document.createElement("img");
      image.src = article.image || "";
      image.alt = "";
      image.loading = "lazy";

      if (!article.image) {
        image.hidden = true;
      }

      image.addEventListener("error", () => {
        image.hidden = true;
      });

      const content = document.createElement("div");
      content.className = "news-content";

      const source = document.createElement("div");
      source.className = "news-source";
      source.textContent = article.source || "News";

      const title = document.createElement("h3");
      title.textContent = article.title || "Untitled article";

      const description = document.createElement("p");
      description.textContent =
        article.description || "No description available.";

      const link = document.createElement("a");
      link.className = "read-link";
      link.href = article.url || "#";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Read Full Story ↗";

      content.append(source, title, description, link);
      card.append(image, content);
      newsContainer.appendChild(card);
    });
  } catch (error) {
    console.error("News loading error:", error);
    statusText.textContent =
      "Could not load news. The server may be waking up. Please try again.";
  }
}

document.querySelectorAll("nav button[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    loadNews(button.dataset.category);
  });
});

loadNews();
