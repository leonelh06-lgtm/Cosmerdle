export default interface TileProp {
  value: string;
  grade: "correct" | "incorrect" | "similar";
}

export default function Tile(props: TileProp) {
  //We can retun one set className and a variable className using this template literal
  return <div className={`tile ${props.grade}`}>{props.value}</div>;
}
