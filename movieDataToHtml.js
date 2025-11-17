
// A simple function to store the watchlist in localstorage, not just the id but an array of the movies
export const setLocalStorage = (watchList) => {
  if(!watchList) return
  localStorage.setItem('watchList', JSON.stringify(watchList))
}

// One function to fetch data, can be reused anywhere, just pass the url as an argument
export const fetchData = async (url) => {
    const res = await fetch(url)
    if (!res.ok) return false
    return res.json()
}
// Just return the needed Html, the movie object passed as an array, and depending from where you call the function
// a string to change the button icon "+" or "-"
export const movieDataToHTML = (movie, icon) => {
  return `
    <div class="movie-card">
        <img src="${movie.Poster}" class="poster">
        <div class="movie-data">
            <div class="first-line">
                <h2>${movie.Title}<h2>
                <i class="fa-solid fa-star yellow-star"></i>
                <span class="star-rating">${movie.Ratings[0].Value}</span>
            </div>
            <div class="second-line">
                <span class="duration">${movie.Runtime}</span>
                <span class="genre">${movie.Genre}</span>
                <button class="watchlist-btn" data-imdbid="${movie.imdbID}">
                    <span class="fa-stack small" style="vertical-align: top;" data-imdbid="${movie.imdbID}">
                        <i class="small-icon-background fa-solid fa-circle fa-stack-2x" data-imdbid="${movie.imdbID}"></i>
                        <i class="small-icon fa-solid fa-${icon} fa-stack-1x fa-inverse" data-imdbid="${movie.imdbID}"></i>
                    </span>
                    <span data-imdbid="${movie.imdbID}">
                        Watchlist
                    </span>
                </button>
            </div>
            <span class="plot">${movie.Plot}</span><span></span>
        </div>
    </div>
    <hr>`
}

// finally iterate over the array of movies to render the html
export const getMovies = async (array, icon) => {
    const main = document.querySelector("main")
    if (!array || !main) return
    main.innerHTML = ''
    for (const data of array) {
        const movie = await fetchData(`https://www.omdbapi.com/?apikey=a6564ddc&i=${data.imdbID}`)
        main.innerHTML += movieDataToHTML(movie, icon)
    }
}