// https://www.omdbapi.com/?s=&apikey=a6564ddc
// https://www.omdbapi.com/?i=tt3896198&apikey=a6564ddc
// {Search: [{Title: 'Blade Runner', Year: '1982', imdbID: 'tt0083658', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOWQ4YTBmNTQtMDYxMC00NGFjLTkwOGQtNzdhNmY1Nzc1MzUxXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Blade Runner 2049', Year: '2017', imdbID: 'tt1856101', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_SX300.jpg'}, {Title: 'Blade Runner: Black Out 2022', Year: '2017', imdbID: 'tt7428594', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZGNiNmNiMTctMDI4OS00OWYxLWE4ZWEtZjFkZjU4ZmY5YzEyXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_SX300.jpg'}, {Title: 'Blade Runner: Black Lotus', Year: '2021–2022', imdbID: 'tt9359796', Type: 'series', Poster: 'https://m.media-amazon.com/images/M/MV5BZDYzYWI2NzYtOWNkMS00YzA4LThlNWEtNmMxNDIwYmVmYTgzXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Dangerous Days: Making Blade Runner', Year: '2007', imdbID: 'tt1080585', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNzI2NjU0MjY4MF5BMl5BanBnXkFtZTgwMjM0NDQzNjE@._V1_SX300.jpg'}, {Title: 'Blade Runner', Year: '1997', imdbID: 'tt0126817', Type: 'game', Poster: 'https://m.media-amazon.com/images/M/MV5BYWRkYjczZWMtN2Q5NS00YWFmLTk3M2MtNWUwNWRjYzdkMjZhXkEyXkFqcGdeQXVyNjExODE1MDc@._V1_SX300.jpg'}, {Title: 'Oscar Pistorius: Blade Runner Killer', Year: '2017', imdbID: 'tt7445510', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNjZiMjYwMTMtNjY1Yi00MGI5LTk1MGUtOTdhMDAzMWJjMjBhXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'On the Edge of 'Blade Runner'', Year: '2000', imdbID: 'tt0281011', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMGRhY2RlMWYtOGQ4Yi00NmMxLWJiZDUtZmRkZjYzYWRlNmExXkEyXkFqcGdeQXVyMTQxNzE3ODA3._V1_SX300.jpg'}, {Title: 'Phenomenon Blade Runner', Year: '2021', imdbID: 'tt14730032', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMmQ1NDA5YWMtMGE5NC00MTU1LTkxNTMtZThkNDg4ZTNjODUzXkEyXkFqcGc@._V1_SX300.jpg'}, {Title: 'Phenomenon Blade Runner', Year: '2021', imdbID: 'tt14730032', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMmQ1NDA5YWMtMGE5NC00MTU1LTkxNTMtZThkNDg4ZTNjODUzXkEyXkFqcGc@._V1_SX300.jpg'}], totalResults: '41', Response: 'True'}

// {Response: 'False', Error: 'Movie not found!'}

//{Title: 'Blade Runner', Year: '1982', Rated: 'R', Released: '25 Jun 1982', Runtime: '117 min', Genre: 'Action, Drama, Sci-Fi', Director: 'Ridley Scott', Writer: 'Hampton Fancher, David Webb Peoples, Philip K. Dick', Actors: 'Harrison Ford, Rutger Hauer, Sean Young', Plot: 'A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth to find their creator.', Language: 'English, German, Cantonese, Japanese, Hungarian, Arabic, Korean', Country: 'United States, United Kingdom, Hong Kong', Awards: 'Nominated for 2 Oscars. 13 wins & 22 nominations total', Poster: 'https://m.media-amazon.com/images/M/MV5BOWQ4YTBmNTQtMDYxMC00NGFjLTkwOGQtNzdhNmY1Nzc1MzUxXkEyXkFqcGc@._V1_SX300.jpg', Ratings: [{Source: 'Internet Movie Database', Value: '8.1/10'}, {Source: 'Rotten Tomatoes', Value: '89%'}, {Source: 'Metacritic', Value: '84/100'}], Metascore: '84', imdbRating: '8.1', imdbVotes: '865,523', imdbID: 'tt0083658', Type: 'movie', DVD: 'N/A', BoxOffice: '$32,914,489', Production: 'N/A', Website: 'N/A', Response: 'True'}

import "./clamp.js";

// export { movieDataToHTML };

const form = document.querySelector("form");
const main = document.querySelector("main");

let watchlist = [];

addEventListener("submit", (e) => {
  e.preventDefault();
  const searchFormData = new FormData(form);
  const movieName = searchFormData.get("movieName");

  main.innerHTML = "";
});

// return array of movie results. Each item has a imdbID
// if no results found: return false (the boolean value)
async function searchMovie(name) {
  name = name.trim();
  name = name.replace(" ", "+");

  let result = await fetch(
    `https://www.omdbapi.com/?apikey=a6564ddc&s=${name}`
  );
  let data = await result.json();
  if (data.Response === "True") {
    return data.Search;
  } else {
    return false;
  }
}

export default async function movieDataToHTML(id) {
  let response = await fetch(
    `https://www.omdbapi.com/?apikey=a6564ddc&i=${id}`
  );
  let movie = await response.json();

  let result = `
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
                            <i class="small-icon fa-solid fa-plus fa-stack-1x fa-inverse" data-imdbid="${movie.imdbID}"></i>
                        </span>
                        <span data-imdbid="${movie.imdbID}">
                            Watchlist
                        </span>
                    </button>
                </div>
                
                <span class="plot">${movie.Plot}</span><span></span>
                
            </div>
        </div>
        <hr>
        `;
  // $clamp(document.querySelector(".plot"), {
  //     clamp: 3,
  //     truncationHTML: `<button>Read more</button>`})
  return result;
}

async function movieDatasToHTML(array) {
  let result = "";
  for (let movie of array) {
    result += await movieDataToHTML(movie.imdbID);
  }
  //   console.log(result);
  main.innerHTML = result;

  for (let card of document.querySelectorAll(".plot")) {
    $clamp(card, {
      clamp: 3,
      //   truncationHTML: "<span></span><button>Read more</button>",
      //   useNativeClamp: false,
    });
  }
}

// movieDatasToHTML(await searchMovie("blade"));

document.addEventListener("click", (e) => {
  // console.log(localStorage.getItem("watchlist"));
  if (e.target.dataset.imdbid) {
    if (localStorage.getItem("watchlist")) {
      watchlist = JSON.parse(localStorage.getItem("watchlist"));
    }
    if (!watchlist.includes(e.target.dataset.imdbid)) {
      watchlist.push(e.target.dataset.imdbid);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    console.log(localStorage.getItem("watchlist"));
  }
  //   console.log(localStorage.getItem("watchlist"));
});

// console.log(localStorage.getItem("watchlist"));

// searchMovie("blade runner")

// fetch(`https://www.omdbapi.com/?apikey=a6564ddc&i=tt0083658`)
//     .then(res => res.json())
//     .then(data => console.log(data))

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const searchFormData = new FormData(form);

  const movieName = searchFormData.get("movieName");

  let searchResult = await searchMovie(movieName);

  if (!searchResult) {
    main.innerHTML = `
            <div class="starting-search">
                <h2>Unable to find what you’re looking for. Please try another search.</h2>
            </div>
        `;
  } else {
    movieDatasToHTML(searchResult);
  }
});
