import { getRandomNum, requireValue } from "./utils";
import type { Character } from "./characters";
import Tile, { type TileProp } from "./Components/Tiles";
const atrList: (keyof Character)[] = [
  "name",
  "gender",
  "planet",
  "species",
  "abilities",
];

export function selectRandomCharacter(characters: Character[]): Character {
  const newChar = characters[getRandomNum(0, characters.length)];
  return requireValue(newChar, "No character available.");
}

export function gradeTiles(
  currentChar: Character,
  goalChar: Character,
  guessedCharacters: Set<Character>,
): TileProp[] {
  const tiles: TileProp[] = [];

  for (const atr of atrList) {
    const value = currentChar[atr];
    let tileValue: string;

    //Checks if its array to convert it to string
    if (Array.isArray(value)) {
      tileValue = value.join(", ");
    } else {
      tileValue = value;
    }

    const tile: TileProp = {
      value: tileValue,
      grade: "incorrect",
    };

    if (atr == "abilities") {
      tile.grade = gradeAbilities(goalChar.abilities, currentChar.abilities);
    } else if (tile.value === goalChar[atr]) {
      tile.grade = "correct";
    }
  }

  return tiles;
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
