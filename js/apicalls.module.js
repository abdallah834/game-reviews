export class Games {
  async fetchData() {
    const allGamesDataUrl =
      "https://free-to-play-games-database.p.rapidapi.com/api/games";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "0091412645mshae2ae7cee2e6f67p11c0a1jsnf506e2f28d73",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    const getAllGamesInfo = await fetch(allGamesDataUrl, options);
    const gamesResponse = await getAllGamesInfo.json();
    return gamesResponse;
  }
  async showData() {
    const response = await this.fetchData();
    return response;
  }
  async getGameDetails(currentid) {
    let url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${currentid}`;
    const detailsOptions = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "0091412645mshae2ae7cee2e6f67p11c0a1jsnf506e2f28d73",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    try {
      const response = await fetch(url, detailsOptions);
      const descriptionResult = await response.json();
      const fullDescription = descriptionResult.description;
      const gameStatus = descriptionResult.status;

      return [fullDescription, gameStatus];
      // statusDetails.textContent = `${descriptionResult.status}`;
      // gameDescriptionDetails.textContent = `${fullDescription}`;
    } catch (error) {
      console.error(error);
    }
  }
}
