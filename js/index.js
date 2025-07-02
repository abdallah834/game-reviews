"use strict";
// Nav elements
import {
  getGamesByCategory as importedCategory,
  DisplayGenre,
} from "/js/ui.module.js";
import { Games } from "/js/apicalls.module.js";

let newObj = new Games();
let genreObj = new DisplayGenre();
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // console.log(entry);
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
const mainSection = document.querySelector(".main-section");
const spinnerContainer = document.querySelector(".spinner-container");
const bgImgSection = document.querySelector(".categories-nav");
const mmorpgTab = document.querySelector(".mmorpg-tab");
const shooterTab = document.querySelector(".shooter-tab");
const sailingTab = document.querySelector(".sailing-tab");
const permadeathTab = document.querySelector(".permadeath-tab");
const superheroTab = document.querySelector(".superhero-tab");
const pixelTab = document.querySelector(".pixel-tab");
const allTabs = [
  mmorpgTab,
  shooterTab,
  sailingTab,
  permadeathTab,
  superheroTab,
  pixelTab,
];
let currentGenre;
allTabs.forEach((tab) => {
  tab.addEventListener("click", async () => {
    spinnerContainer.classList.remove("d-none");
    // saving each genre arrays in an arr
    currentGenre = await importedCategory(`${tab.textContent}`);
    // displaying all game genres
    gamesRow.innerHTML = genreObj.displayGamesGenre(currentGenre);
    spinnerContainer.classList.add("d-none");
    // turning a nodelist to an array
    let gameCards = document.querySelectorAll(".card");
    let cardsArr = [...gameCards];
    cardsArr.forEach((el) => observer.observe(el));

    addAndRemoveGenreDetails(cardsArr);
  });
});
// Details elemnts
const categoryLinks = document.querySelectorAll(".nav-link");
const gameDetailsCloseBtn = document.querySelector(".game-details-colse-btn");
const gameDetailsPage = document.querySelector(".game-details");
const gamesRow = document.querySelector(".games-row");
let currentCardIndex;
let currentId;

const allGamesArr = await newObj.showData();

// Details section elements
const imgDetails = document.querySelector(".details-img");
const gameDetailsTitleEl = document.querySelector(".game-details-title");
const categoryDetailsEl = document.querySelector(".details-category");
const platformDetails = document.querySelector(".details-platform");
const statusDetails = document.querySelector(".details-status");
const gameDescriptionDetails = document.querySelector(
  ".details-game-description"
);
const visitBtn = document.querySelector(".detials-visit-btn");
////////////////////////////////////
const allGamesDataUrl =
  "https://free-to-play-games-database.p.rapidapi.com/api/games";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "0091412645mshae2ae7cee2e6f67p11c0a1jsnf506e2f28d73",
    "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
  },
};
// getting all data and displaying them
async function getGamesData() {
  try {
    gamesRow.innerHTML = genreObj.displayGamesGenre(allGamesArr);
    spinnerContainer.classList.add("d-none");

    let gameCards = document.querySelectorAll(".card");
    let cardsArr = [...gameCards];

    cardsArr.forEach((el) => observer.observe(el));

    addAndRemoveDetails(cardsArr);
  } catch (error) {
    console.error(error);
  }
}
getGamesData();

// active links
categoryLinks.forEach((link) => {
  link.addEventListener("click", function () {
    resetActiveClass();
    link.classList.add("active");
  });
});
function resetActiveClass() {
  categoryLinks.forEach((link) => {
    link.classList.remove("active");
  });
}
//////////////////////////////////////

// Close Game Details page and enable scrolling
gameDetailsCloseBtn.addEventListener("click", () => {
  gameDetailsPage.classList.add("d-none");
  bgImgSection.classList.remove("d-none");
  mainSection.classList.remove("d-none");
});

function changeAllDetailsTxt(currentindex) {
  imgDetails.setAttribute("src", allGamesArr[currentindex].thumbnail);
  gameDetailsTitleEl.textContent = `Title: ${allGamesArr[currentindex].title}`;
  categoryDetailsEl.textContent = `${allGamesArr[currentindex].genre}`;
  platformDetails.textContent = `${allGamesArr[currentindex].platform}`;
  visitBtn.setAttribute("href", `${allGamesArr[currentCardIndex].game_url}`);
  // console.log(allGamesArr[currentindex]);
}
function changeGenreDetailsTxt(currentindex) {
  imgDetails.setAttribute("src", currentGenre[currentindex].thumbnail);
  gameDetailsTitleEl.textContent = `Title: ${currentGenre[currentindex].title}`;
  categoryDetailsEl.textContent = `${currentGenre[currentindex].genre}`;
  platformDetails.textContent = `${currentGenre[currentindex].platform}`;
  visitBtn.setAttribute("href", `${currentGenre[currentCardIndex].game_url}`);
  // console.log(currentGenre[currentindex]);
}

// getting game details

// importing sort by category function
// displaying all games

function addAndRemoveDetails(cardsArr) {
  cardsArr.forEach((card) => {
    card.addEventListener("click", async () => {
      gameDetailsPage.classList.remove("d-none");
      bgImgSection.classList.add("d-none");
      mainSection.classList.add("d-none");
      spinnerContainer.classList.remove("d-none");
      currentCardIndex = cardsArr.indexOf(card);
      currentId = allGamesArr[currentCardIndex].id;
      changeAllDetailsTxt(currentCardIndex);
      const importedDetes = await newObj.getGameDetails(currentId);
      const gameStatus = importedDetes[1];
      const gameDesc = importedDetes[0];
      statusDetails.textContent = `${gameStatus}`;
      gameDescriptionDetails.textContent = `${gameDesc}`;
      spinnerContainer.classList.add("d-none");
    });
  });
}
function addAndRemoveGenreDetails(cardsArr) {
  cardsArr.forEach((card) => {
    card.addEventListener("click", async () => {
      gameDetailsPage.classList.remove("d-none");
      bgImgSection.classList.add("d-none");
      mainSection.classList.add("d-none");

      currentCardIndex = cardsArr.indexOf(card);
      currentId = currentGenre[currentCardIndex].id;
      changeGenreDetailsTxt(currentCardIndex);
      spinnerContainer.classList.remove("d-none");
      const importedDetes = await newObj.getGameDetails(currentId);
      const gameStatus = importedDetes[1];
      const gameDesc = importedDetes[0];
      statusDetails.textContent = `${gameStatus}`;
      gameDescriptionDetails.textContent = `${gameDesc}`;
      spinnerContainer.classList.add("d-none");
    });
  });
}
