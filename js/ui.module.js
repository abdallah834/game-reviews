export async function getGamesByCategory(category) {
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "0091412645mshae2ae7cee2e6f67p11c0a1jsnf506e2f28d73",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error);
  }
}
export class DisplayGenre {
  displayGamesGenre(currentGenre) {
    let box = ``;
    for (let i = 0; i < currentGenre.length; i++) {
      // gamesRow.insertAdjacentHTML(
      //   "afterbegin",
      //   `<div class="col">
      //     <div class="card">
      //       <img
      //         src="${currentGenre[i].thumbnail}"
      //         class="game-image card-img-top"
      //         alt="..."
      //       />
      //       <div class="card-body">
      //         <div
      //           class="game-info d-flex justify-content-between align-items-center mb-2"
      //         >
      //           <span class="card-title mb-0">${currentGenre[i].title}</span>
      //           <button class="pricing-btn px-3 py-2">free</button>
      //         </div>
      //         <p class="card-text text-center">
      //           ${currentGenre[i].short_description}
      //         </p>
      //       </div>
      //       <div
      //         class="card-footer d-flex justify-content-between align-items-center"
      //       >
      //         <span class="category card-footer-txt text-uppercase"
      //           >${currentGenre[i].genre}</span
      //         >
      //         <span class="platform card-footer-txt">${currentGenre[i].platform}</span>
      //       </div>
      //     </div>
      //   </div>`
      // );
      // slow version
      box += `<div class="col">
      <div class="card hidden">
        <img
          src="${currentGenre[i].thumbnail}"
          class="game-image card-img-top "
          alt="..."
        />
        <div class="card-body">
          <div class="game-info d-flex justify-content-between align-items-center mb-2">
            <span class="card-title mb-0">${currentGenre[i].title}</span>
            <button class="pricing-btn px-3 py-2">free</button>
          </div>
          <div class="card-txt-container">
          <p class="card-text text-center py-3">
          ${currentGenre[i].short_description}
          </p>
          </div>

        </div>
        <div class="card-footer d-flex justify-content-between align-items-center">
          <span class="category card-footer-txt text-uppercase">
          ${currentGenre[i].genre}
          </span>
          <span class="platform card-footer-txt">${currentGenre[i].platform}</span>
        </div>
      </div>
    </div>
    `;
    }
    return box;
  }
}
