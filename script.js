// 'https://www.omdbapi.com/?i=tt3896198&apikey=f4563a13'

async function main(searchTerm = 'avengers'){
    const loading = document.querySelector('#loading');
    loading.classList.remove('hidden')
    const movies = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&apikey=f4563a13`)
    const moviesData = await movies.json();
    loading.classList.add('hidden');

    if (moviesData.Response === 'True'){
        renderMovies(moviesData.Search)
    }else{
        document.querySelector('#movie-results').innerHTML = '<p>No movies found.</p>';
    }
}

function renderMovies(movies){
    const movieResults = movies.map((movie) => {
        const poster = movie.Poster !=='N/A' ? movie.Poster : '';

        return `<div class="movie-card">
          <img
            class="movie-card__img"
            src="${poster}"
            alt="${movie.Title}"
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`;
    }).join('');

    document.querySelector('#movie-results').innerHTML = movieResults;
}

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm) {
        main(searchTerm);
    }
});

main("avengers");