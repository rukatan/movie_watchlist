import movieDataToHTML from "/index.js";

const main = document.querySelector("main");

let result = "";

let data = JSON.parse(localStorage.getItem("watchlist"));
console.log(data);

(async () => {
  if (data) {
    for (let movie of data) {
      result += await movieDataToHTML(movie);
    }
    main.innerHTML = result;
  }
})();
