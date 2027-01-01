export interface Character {
  name: string;
  aliases: string[];
  gender: string;
  planet: string;
  species: string;
  abilities: string[];
}

export const characters: Character[] = [
  {
    name: "Kaladin Stormblessed",
    aliases: ["kaladin", "Stormblessed"],
    gender: "Male",
    planet: "Roshar",
    species: "Human",
    abilities: ["Surgebinding", "Windrunner"],
  },
  {
    name: "Vin Venture",
    aliases: ["vin"],
    gender: "Female",
    planet: "Scadriel",
    species: "Human",
    abilities: ["Allomancy", "Mistborn"],
  },
  {
    name: "Dalinar Kholin",
    aliases: ["Dalinar", "Blackthorn"],
    gender: "Male",
    planet: "Roshar",
    species: "Human",
    abilities: ["Surgebinding", "Bondsmith"],
  },

  {
    name: "Elend Venture",
    aliases: ["Elend"],
    gender: "Male",
    planet: "Scadriel",
    species: "Human",
    abilities: ["None"],
  },
];

function initCharMap(characters: Character[]): Map<string, Character> {
  //Creates a hasmap for O(1) quick character look up
  const characterMap = new Map<string, Character>();
  for (const character of characters) {
    characterMap.set(character.name.toLowerCase(), character);
    for (const alias of character.aliases) {
      characterMap.set(alias.toLowerCase(), character);
    }
  }
  return characterMap;
}
export let characterMap = initCharMap(characters);
export const guessedCharacters = new Set<Character>();
