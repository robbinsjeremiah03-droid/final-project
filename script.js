// 'https://www.omdbapi.com/?i=tt3896198&apikey=f4563a13'
let moviesData = {search: []};
async function main(searchTerm){
    const loading = document.querySelector('#loading');
    loading.classList.remove('hidden')
    const movies = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&apikey=f4563a13`)
    moviesData = await movies.json();
    loading.classList.add('hidden');

    if (moviesData.Response === 'True'){
        const movieList = renderMovies(moviesData.Search)
        console.log(moviesData, moviesData.Search)
        document.querySelector('#movie-results').innerHTML = movieList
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

    return movieResults

}

// function updateDisplay(){
//     const sortSelect = document.querySelector('#sortSelect');
//     sortSelect.addEventListener('change', updateDisplay);
// }


const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm) {
        main(searchTerm);
        console.log(searchTerm)
    }
});

const sortSelect = document.querySelector('#sortSelect');
const movieContainer = document.querySelector('#movie-results');

function updateDisplay(){
    const sortValue = sortSelect.value;
    let sortedMovies = [...moviesData.Search];
    if (sortValue === "a-z"){
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    }
    if (sortValue === "z-a"){
        sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title))
    }
    if(sortValue === "newest"){
        sortedMovies.sort((a,b) => Number(b.Year) - Number(a.Year))
    }
    if(sortValue === "oldest"){
        sortedMovies.sort((a,b) => Number(a.Year) - Number(b.Year))
    }
    movieContainer.innerHTML = renderMovies(sortedMovies);
}

sortSelect.addEventListener("change", updateDisplay);
main ('marvel');