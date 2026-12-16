import { characters, characterMap, guessedCharacters } from "./characters";
import { restartGame, gradeTiles, handleVictory } from "./game";
import { getRandomNum, requireValue } from "./utils";
import * as dom from "./dom";
let goalChar = requireValue(
  characters[getRandomNum(0, characters.length)],
  "GoalCharacter not foudn.",
);

dom.charInput.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(dom.textInput.value);
  let currentChar = characterMap.get(dom.textInput.value.trim().toLowerCase());
  if (currentChar == undefined) {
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
  goalChar = restartGame(goalChar, guessedCharacters, characters);
});
