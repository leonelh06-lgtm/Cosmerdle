import BookSelection from "./Components/BookSelection";
import GuessContainer from "./Components/GuessContainer";
import GuessingBoard from "./Components/GuessingBoard";
import type { TileProp } from "./Components/Tiles";
import { useState } from "react";
import { characterMap } from "./characters";
import { gradeTiles, selectRandomCharacter } from "./game";
import type { Character } from "./characters";
import { characters } from "./characters";
import VictoryScreen from "./Components/VictoryScreen";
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
  //Handles Victory State
  const [hasWon, setHasWon] = useState(false);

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

    // Create a new row of tiles
    const newRow = gradeTiles(currChar, goalChar);

    //Appends the row to the array of rows
    setRows((previous) => [...previous, newRow]);

    if (currChar === goalChar) {
      setHasWon(true);
    }
  }

  function handleVictory() {
    if (hasWon) {
      return (
        <div>
          <VictoryScreen onRestart={handleRestart}></VictoryScreen>
        </div>
      );
    }
    return null;
  }
  function handleRestart() {
    setRows([]);
    setGoalChar(selectRandomCharacter(characters));
    setGuessedCharacters(new Set());
    setHasWon(false);
  }
  return (
    <div>
      <header className="game-header">
        <h1 id="title">Cosmeredle</h1>
        <h2>Guess the mystery Cosmere character!</h2>
      </header>
      <BookSelection></BookSelection>
      {handleVictory()}
      <GuessContainer onGuess={handleGuess}></GuessContainer>
      <GuessingBoard rows={rows}></GuessingBoard>
    </div>
  );
}
