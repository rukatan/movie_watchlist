import { getMovies, setLocalStorage } from '../movieDataToHtml.js'

// delete movies from local storage, simimar aproach to addMovies
const deleteMovies = () => {
  document.addEventListener('click', (e) => {
    const watchList = JSON.parse(localStorage.getItem("watchList")) ?? []
    const target = e.target.dataset.imdbid
    if (!target) return
    const newWatchList = watchList.filter((movie) => movie.imdbID !== target)
    setLocalStorage(newWatchList)
    getMovies(newWatchList, 'minus')
  })
}

// finaly render the watchlist
const getWatchList = () => {
  const watchList = JSON.parse(localStorage.getItem("watchList")) ?? []
  const main = document.querySelector("main")
  if (watchList.length === 0) {
    main.innerHTML = ` 
    <div class="starting-search">
      <h2>Your watchlist looks empty</h2>
    </div>`
    return
  } 
  getMovies(watchList, 'minus')
  deleteMovies(watchList)
}
// call this function imediatly
getWatchList()



  

