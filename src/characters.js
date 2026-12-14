import { getRandomNum } from "/src/utils.js";
export const characters = [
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

function initCharMap(characters) {
  //Creates a hasmap for O(1) quick character look up
  const characterMap = new Map();
  for (const character of characters) {
    characterMap.set(character.name.toLowerCase(), character);
    for (const alias of character.aliases) {
      characterMap.set(alias.toLowerCase(), character);
    }
  }
  return characterMap;
}
export let characterMap = initCharMap(characters);
export const guessedCharacters = new Set();
