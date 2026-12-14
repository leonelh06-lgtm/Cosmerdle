import { victoryScreen, textInput } from "/src/dom.js";
import { getRandomNum } from "/src/utils.js";
const atrList = ["name", "gender", "planet", "species", "abilities"];

export function restartGame(document, goalChar, guessedCharacters, characters) {
  guessedCharacters.clear();
  goalChar = characters[getRandomNum(0, characters.length)];
  victoryScreen.hidden = true;
  textInput.disabled = false;
  const allTiles = document.querySelectorAll(".tile");
  for (const tile of allTiles) {
    tile.remove();
  }
  return goalChar;
}

export function gradeTiles(
  currentChar,
  gameBoard,
  goalChar,
  guessedCharacters,
) {
  for (let i = 0; i < 5; i++) {
    const tile = document.createElement("div");
    const attribute = atrList[i];
    tile.classList.add("tile");
    gameBoard.append(tile);

    if (i == 0) {
      tile.textContent = currentChar.name;
      if (goalChar == currentChar) {
        tile.classList.add("correct");
      } else {
        tile.classList.add("incorrect");
      }
      continue;
    }
    if (i == 4) {
      tile.textContent = currentChar.abilities.join(", ");
      tile.classList.add(
        gradeAbilities(goalChar.abilities, currentChar.abilities),
      );
      guessedCharacters.add(currentChar);
      continue;
    }
    tile.textContent = currentChar[attribute];
    if (goalChar[attribute] == currentChar[attribute]) {
      tile.classList.add("correct");
    } else {
      tile.classList.add("incorrect");
    }
  }
}

export function handleVictory(
  currentChar,
  goalChar,
  guessedCharacters,
  guessCounter,
) {
  if (goalChar == currentChar) {
    guessCounter.textContent =
      "Total Guesses: " + guessedCharacters.size.toString();
    victoryScreen.hidden = false;
    textInput.disabled = true;
  }
}

function gradeAbilities(goalAbs, currAbs) {
  if (
    goalAbs.length == currAbs.length &&
    goalAbs.every((val) => currAbs.includes(val))
  ) {
    return "correct";
  } else if (goalAbs.some((val) => currAbs.includes(val))) {
    return "similar";
  }
  return "incorrect";
}
