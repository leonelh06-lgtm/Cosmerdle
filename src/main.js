import {
  characters,
  characterMap,
  guessedCharacters,
} from "/src/characters.js";
import { restartGame, gradeTiles, handleVictory } from "/src/game.js";
import { getRandomNum } from "/src/utils.js";
import * as dom from "./dom.js";
let goalChar = characters[getRandomNum(0, characters.length)];

dom.charInput.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(dom.textInput.value);
  let currentChar = characterMap.get(dom.textInput.value.trim().toLowerCase());
  if (!characterMap.has(dom.textInput.value.trim().toLowerCase())) {
    console.log("Invalid Character.");
    dom.textInput.value = "";
    return;
  }
  if (guessedCharacters.has(currentChar)) {
    console.log("Already Guessed.");
    dom.textInput.value = "";
    return;
  }

  gradeTiles(currentChar, dom.gameBoard, goalChar, guessedCharacters);

  dom.textInput.value = "";
  console.clear();

  handleVictory(currentChar, goalChar, guessedCharacters, dom.guessCounter);
});

dom.victoryButton.addEventListener("click", () => {
  goalChar = restartGame(document, goalChar, guessedCharacters, characters);
});
