// Dom

const container = document.getElementById("container");
const searchBtn = document.getElementById("searchBtn");
const detailContainer = document.getElementById("detail");



// Event user

if (searchBtn) {
  searchBtn.addEventListener("click", fetchAnimes);
}


// Search animes

async function fetchAnimes() {

  const input = document.getElementById("searchInput").value;

  if (!input) return;

  container.innerHTML = "Loading...";

  try {

    // Api request

    const response = await fetch(
      `https://api.jikan.moe/v4/anime?q=${input}&limit=6`
    );

    const result = await response.json();
    const animes = result.data;


    if (!animes || animes.length === 0) {
      container.innerHTML = "No animes found";
      return;
    }

    container.innerHTML = "";

    // Render cards

    animes.forEach(anime => {

      container.innerHTML += `
        <div class="card">
          <h2>${anime.title}</h2>

          <img src="${anime.images.jpg.large_image_url}" />

          <p>
            ${anime.synopsis
          ? anime.synopsis.substring(0, 140) + "..."
          : "No synopsis available"
        }
          </p>

          <button onclick="goToDetail(${anime.mal_id})">
            See more
          </button>
        </div>
      `;
    });

  } catch (error) {

    // Error state

    container.innerHTML = "Something went wrong";
  }
}



// Redirection

function goToDetail(id) {
  window.location.href = `anime.html?id=${id}`;
}




// Detail page

if (detailContainer) {

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id) {
    fetchAnimeDetail(id);
  }
}


// Detail anime

async function fetchAnimeDetail(id) {

  detailContainer.innerHTML = "Loading...";

  try {

    // Api
    const response = await fetch(
      `https://api.jikan.moe/v4/anime/${id}/full`
    );

    const result = await response.json();
    const anime = result.data;

    if (!anime) {
      detailContainer.innerHTML = "Anime not found";
      return;
    }

    detailContainer.innerHTML = `
      <div class="detail-content">

        <img src="${anime.images.jpg.large_image_url}" />

        <div class="detail-info">
          <h1>${anime.title}</h1>

          <p>${anime.synopsis || "No synopsis available"}</p>

          <div class="detail-meta">
            <p><strong>Started:</strong> ${anime.aired.from || "Unknown"}</p>
            <p><strong>Ended:</strong> ${anime.aired.to || "Ongoing"}</p>
          </div>
        </div>

      </div>
    `;

  } catch (error) {

    // Error state
    detailContainer.innerHTML = "Error loading anime";
  }
}
