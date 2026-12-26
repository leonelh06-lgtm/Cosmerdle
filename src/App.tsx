import BookSelection from "./Components/BookSelection";
import GuessContainer from "./Components/GuessContainer";
export default function App() {
  return (
    <div>
      <header className="game-header">
        <h1 id="title">Cosmeredle</h1>
        <h2>Guess the mystery Cosmere character!</h2>
      </header>
      <BookSelection></BookSelection>
      <GuessContainer></GuessContainer>
    </div>
  );
}
