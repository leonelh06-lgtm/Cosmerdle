import { requireValue } from "./utils";

export const gameBoard = requireValue(
  document.querySelector<HTMLElement>(".game-board"),
  "GameBoard not found.",
);
export const guessCounter = requireValue(
  document.querySelector(".guess-counter"),
  "GuessCounter not found.",
);
export const characterName = document.getElementById("character-name");
export const charInput = requireValue(
  document.querySelector(".guess-container"),
  "CharachterInput not found.",
);
export const textInput = requireValue(
  document.getElementById("character-input") as HTMLInputElement | null,
  "TextInput not found.",
);
export const victoryScreen = requireValue(
  document.querySelector<HTMLDivElement>(".victory-message"),
  "VictoryScreen not found.",
);
export const victoryButton = requireValue(
  document.getElementById("victory-button"),
  "victoryButton not found.",
);
export let allTiles = document.querySelectorAll(".tile");
