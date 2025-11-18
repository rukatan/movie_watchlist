// https://www.omdbapi.com/?s=&apikey=a6564ddc
// https://www.omdbapi.com/?i=tt3896198&apikey=a6564ddc
// {Search: [{Title: 'Blade Runner', Year: '1982', imdbID: 'tt0083658', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOWQ4YTBmNTQtMDYxMC00NGFjLTkwOGQtNzdhNmY1Nzc1MzUxXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Blade Runner 2049', Year: '2017', imdbID: 'tt1856101', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_SX300.jpg'}, {Title: 'Blade Runner: Black Out 2022', Year: '2017', imdbID: 'tt7428594', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZGNiNmNiMTctMDI4OS00OWYxLWE4ZWEtZjFkZjU4ZmY5YzEyXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_SX300.jpg'}, {Title: 'Blade Runner: Black Lotus', Year: '2021–2022', imdbID: 'tt9359796', Type: 'series', Poster: 'https://m.media-amazon.com/images/M/MV5BZDYzYWI2NzYtOWNkMS00YzA4LThlNWEtNmMxNDIwYmVmYTgzXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Dangerous Days: Making Blade Runner', Year: '2007', imdbID: 'tt1080585', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNzI2NjU0MjY4MF5BMl5BanBnXkFtZTgwMjM0NDQzNjE@._V1_SX300.jpg'}, {Title: 'Blade Runner', Year: '1997', imdbID: 'tt0126817', Type: 'game', Poster: 'https://m.media-amazon.com/images/M/MV5BYWRkYjczZWMtN2Q5NS00YWFmLTk3M2MtNWUwNWRjYzdkMjZhXkEyXkFqcGdeQXVyNjExODE1MDc@._V1_SX300.jpg'}, {Title: 'Oscar Pistorius: Blade Runner Killer', Year: '2017', imdbID: 'tt7445510', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNjZiMjYwMTMtNjY1Yi00MGI5LTk1MGUtOTdhMDAzMWJjMjBhXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'On the Edge of 'Blade Runner'', Year: '2000', imdbID: 'tt0281011', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMGRhY2RlMWYtOGQ4Yi00NmMxLWJiZDUtZmRkZjYzYWRlNmExXkEyXkFqcGdeQXVyMTQxNzE3ODA3._V1_SX300.jpg'}, {Title: 'Phenomenon Blade Runner', Year: '2021', imdbID: 'tt14730032', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMmQ1NDA5YWMtMGE5NC00MTU1LTkxNTMtZThkNDg4ZTNjODUzXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Phenomenon Blade Runner', Year: '2021', imdbID: 'tt14730032', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMmQ1NDA5YWMtMGE5NC00MTU1LTkxNTMtZThkNDg4ZTNjODUzXkEyXkFqcGc@._V1_SX300.jpg'}], totalResults: '41', Response: 'True'}

// {Response: 'False', Error: 'Movie not found!'}

//{Title: 'Blade Runner', Year: '1982', Rated: 'R', Released: '25 Jun 1982', Runtime: '117 min', Genre: 'Action, Drama, Sci-Fi', Director: 'Ridley Scott', Writer: 'Hampton Fancher, David Webb Peoples, Philip K. Dick', Actors: 'Harrison Ford, Rutger Hauer, Sean Young', Plot: 'A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth to find their creator.', Language: 'English, German, Cantonese, Japanese, Hungarian, Arabic, Korean', Country: 'United States, United Kingdom, Hong Kong', Awards: 'Nominated for 2 Oscars. 13 wins & 22 nominations total', Poster: 'https://m.media-amazon.com/images/M/MV5BOWQ4YTBmNTQtMDYxMC00NGFjLTkwOGQtNzdhNmY1Nzc1MzUxXkEyXkFqcGc@._V1_SX300.jpg', Ratings: [{Source: 'Internet Movie Database', Value: '8.1/10'}, {Source: 'Rotten Tomatoes', Value: '89%'}, {Source: 'Metacritic', Value: '84/100'}], Metascore: '84', imdbRating: '8.1', imdbVotes: '865,523', imdbID: 'tt0083658', Type: 'movie', DVD: 'N/A', BoxOffice: '$32,914,489', Production: 'N/A', Website: 'N/A', Response: 'True'}

// get the needed functions external
import { fetchData, getMovies, setLocalStorage } from "./movieDataToHtml.js"

const form = document.querySelector("form")

const submitForm = async (e) => {
    e.preventDefault()
    const searchFormData = new FormData(form)
    const movieName = searchFormData.get("movieName");

    // call fetchData and pass the url as an argument
    const searchResult = await fetchData(`${'https://www.omdbapi.com/?apikey=a6564ddc&s='}${movieName}`);
    // return html for errors
    if (searchResult.Error) {

      return document.querySelector("main").innerHTML = `
        <div class="starting-search">
            <h2>Unable to find what you’re looking for. Please try another search.</h2>
        </div>`
    }
    // if no error render 
    getMovies(searchResult.Search)
    addMovies(searchResult.Search)
}

// function to add movies to watchlist
const addMovies = async (array) => {

  // check if there is allready some data and store it 
  const watchList = JSON.parse(localStorage.getItem('watchList')) ?? []
  
  document.addEventListener("click", (e) => {
    const target = e.target.dataset.imdbid
    // use filter method to search for the movie directly within the passed data()
    const movie = array.filter((movie) => movie.imdbID === target)[0]
    if (!target || !movie) return
    // check with find to not save movies twice
    if (!watchList.find(storedMovie => storedMovie.imdbID === movie.imdbID)){
      watchList.push(movie)
      // pass watchList to store it in local storage
      setLocalStorage(watchList)
    }
  })
}

// add the listener to your form and pass the function
form.addEventListener('submit', submitForm)
