interface VictoryScreenProp {
  onRestart: () => void;
}

export default function VictoryScreen(prop: VictoryScreenProp) {
  return (
    <div id="victory-message" className="victory-message">
      You Win!
      <div className="guess-counter"></div>
      <button id="victory-button" type="button" onClick={prop.onRestart}>
        Play Again.
      </button>
    </div>
  );
}
