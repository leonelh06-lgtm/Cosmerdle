import BookSelection from "./Components/BookSelection";
import GuessContainer from "./Components/GuessContainer";
import GuessingBoard from "./Components/GuessingBoard";
import type { TileProp } from "./Components/Tiles";
export default function App() {
  return (
    <div>
      <header className="game-header">
        <h1 id="title">Cosmeredle</h1>
        <h2>Guess the mystery Cosmere character!</h2>
      </header>
      <BookSelection></BookSelection>
      <GuessContainer></GuessContainer>
      <GuessingBoard
        rows={[
          [
            { value: "Kaladin", grade: "incorrect" },
            { value: "Male", grade: "correct" },
            { value: "Roshar", grade: "correct" },
            { value: "Human", grade: "correct" },
            { value: "Surgebinding, Windrunner", grade: "similar" },
          ],
          [
            { value: "Vin", grade: "incorrect" },
            { value: "Female", grade: "incorrect" },
            { value: "Scadrial", grade: "incorrect" },
            { value: "Human", grade: "correct" },
            { value: "Allomancy, Mistborn", grade: "incorrect" },
          ],
          [
            { value: "Dalinar", grade: "correct" },
            { value: "Male", grade: "correct" },
            { value: "Roshar", grade: "correct" },
            { value: "Human", grade: "correct" },
            { value: "Surgebinding, Bondsmith", grade: "correct" },
          ],
        ]}
      ></GuessingBoard>
    </div>
  );
}
