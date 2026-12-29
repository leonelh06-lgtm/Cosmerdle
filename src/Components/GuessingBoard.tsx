import Tile from "./Tiles";
import GuessRow from "./GuessRow";
import type { TileProp } from "./Tiles";
interface GuessingBoardProp {
  rows: TileProp[][];
}
export default function GuessingBoard(props: GuessingBoardProp) {
  return (
    <>
      <div className="board-title">Guessing Board</div>
      <div className="game-board">
        <div className="board-heading">Character</div>
        <div className="board-heading">Gender</div>
        <div className="board-heading">Planet</div>
        <div className="board-heading">Species</div>
        <div className="board-heading">Abilities</div>
        {props.rows.map((row, index) => (
          <GuessRow key={index} tileProps={row}></GuessRow>
        ))}
      </div>
    </>
  );
}
