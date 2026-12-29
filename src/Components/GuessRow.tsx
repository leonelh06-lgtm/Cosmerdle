import { resumeAndPrerenderToNodeStream } from "react-dom/static";
import Tile from "./Tiles";
import type { TileProp } from "./Tiles";

interface GuessRowProp {
  tileProps: TileProp[];
}

export default function GuessRow(props: GuessRowProp) {
  return props.tileProps.map((tile, index) => {
    return <Tile key={index} value={tile.value} grade={tile.grade}></Tile>;
  });
}
