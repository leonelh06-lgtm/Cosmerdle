import BookSelection from "./Components/BookSelection";
import GuessContainer from "./Components/GuessContainer";
import GuessingBoard from "./Components/GuessingBoard";
import type { TileProp } from "./Components/Tiles";
import { useState } from "react";
import { characterMap } from "./characters";
import { selectRandomCharacter } from "./game";
import type { Character } from "./characters";
import { characters } from "./characters";
export default function App() {
  //Handles state for row property array
  const [rows, setRows] = useState<TileProp[][]>([]);
  //Handles state for goal character
  const [goalChar, setGoalChar] = useState<Character>(() =>
    selectRandomCharacter(characters),
  );
  //Handles state for guessed chracter set
  const [guessedChracters, setGuessedCharacters] = useState<Set<Character>>(
    () => new Set<Character>(),
  );

  function handleGuess(guess: string): void {
    const currChar = characterMap.get(guess.trim().toLowerCase());
    if (currChar == undefined) {
      console.log("Character not found.");
      return;
    }

    if (guessedChracters.has(currChar)) {
      console.log("Already guessed");
      return;
    }

    //Cant just change state variable you must create a new set and then update the state
    setGuessedCharacters((previous) => {
      const updated = new Set(previous);
      updated.add(currChar);
      return updated;
    });

    console.log(currChar);
  }
  return (
    <div>
      <header className="game-header">
        <h1 id="title">Cosmeredle</h1>
        <h2>Guess the mystery Cosmere character!</h2>
      </header>
      <BookSelection></BookSelection>
      <GuessContainer onGuess={handleGuess}></GuessContainer>
      <GuessingBoard rows={rows}></GuessingBoard>
    </div>
  );
}
