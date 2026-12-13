const characterName = document.getElementById("character-name");
const charInput = document.querySelector(".guess-container");
const textInput = document.getElementById("character-input");
const gameBoard = document.querySelector(".game-board");
const victoryScreen = document.querySelector(".victory-message");
const victoryButton = document.getElementById("victory-button");
const guessCounter = document.querySelector(".guess-counter");
const characters = [
  {
    name: "Kaladin Stormblessed",
    aliases: ["kaladin", "Stormblessed"],
    gender: "Male",
    planet: "Roshar",
    species: "Human",
    abilities: ["Surgebinding"],
  },
  {
    name: "Vin Venture",
    aliases: ["vin"],
    gender: "Female",
    planet: "Scadriel",
    species: "Human",
    abilities: ["Allomancy", "Surgebinding"],
  },
  {
    name: "Dalinar Kholin",
    aliases: ["dalinar"],
    gender: "Male",
    planet: "Roshar",
    species: "Human",
    abilities: ["Surgebinding"],
  },
];

//Creates a hasmap for O(1) quick character look up
const characterMap = new Map();
for (const character of characters) {
  characterMap.set(character.name.toLowerCase(), character);
  for (const alias of character.aliases) {
    characterMap.set(alias.toLowerCase(), character);
  }
}

function restartGame() {
  guessedCharacters.clear();
  goalChar = characters[getRandomNum(0, characters.length)];
  victoryScreen.hidden = true;
  textInput.disabled = false;
  allTiles = document.querySelectorAll(".tile");
  for (const tile of allTiles) {
    tile.remove();
  }
}

function gradeTiles(currentChar) {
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

function handleVictory(currentChar) {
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

function getRandomNum(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

let goalChar = characters[getRandomNum(0, characters.length)];
const atrList = ["name", "gender", "planet", "species", "abilities"];

const guessedCharacters = new Set();

charInput.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(textInput.value);
  if (!characterMap.has(textInput.value.trim().toLowerCase())) {
    console.log("Invalid Character.");
    textInput.value = "";
    return;
  }
  if (guessedCharacters.has(currentChar)) {
    console.log("Already Guessed.");
    textInput.value = "";
    return;
  }
  let currentChar = characterMap.get(textInput.value.trim().toLowerCase());

  gradeTiles(currentChar);

  textInput.value = "";
  console.clear();

  handleVictory(currentChar);
});

victoryButton.addEventListener("click", () => {
  restartGame();
});
