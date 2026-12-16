import { victoryScreen, textInput } from "./dom";
import { getRandomNum, requireValue } from "./utils";
import type { Character } from "./characters";
const atrList: (keyof Character)[] = [
  "name",
  "gender",
  "planet",
  "species",
  "abilities",
];

export function restartGame(
  goalChar: Character,
  guessedCharacters: Set<Character>,
  characters: Character[],
): Character {
  guessedCharacters.clear();
  const newChar = characters[getRandomNum(0, characters.length)];
  victoryScreen.hidden = true;
  textInput.disabled = false;
  const allTiles = document.querySelectorAll(".tile");
  for (const tile of allTiles) {
    tile.remove();
  }
  return requireValue(newChar, "No character available.");
}

export function gradeTiles(
  currentChar: Character,
  gameBoard: HTMLElement,
  goalChar: Character,
  guessedCharacters: Set<Character>,
): void {
  for (const attribute of atrList) {
    const tile = document.createElement("div");
    const value = currentChar[attribute];
    if (Array.isArray(value)) {
      tile.textContent = value.join(", ");
    } else {
      tile.textContent = value;
    }

    tile.classList.add("tile");
    gameBoard.append(tile);

    if (attribute == "name") {
      if (goalChar == currentChar) {
        tile.classList.add("correct");
      } else {
        tile.classList.add("incorrect");
      }
      continue;
    }
    if (attribute == "abilities") {
      tile.classList.add(
        gradeAbilities(goalChar.abilities, currentChar.abilities),
      );
      guessedCharacters.add(currentChar);
      continue;
    }
    if (goalChar[attribute] == currentChar[attribute]) {
      tile.classList.add("correct");
    } else {
      tile.classList.add("incorrect");
    }
  }
}

export function handleVictory(
  currentChar: Character,
  goalChar: Character,
  guessedCharacters: Set<Character>,
  guessCounter: Element,
) {
  if (goalChar == currentChar) {
    guessCounter.textContent =
      "Total Guesses: " + guessedCharacters.size.toString();
    victoryScreen.hidden = false;
    textInput.disabled = true;
  }
}

function gradeAbilities(goalAbs: String[], currAbs: String[]) {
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
