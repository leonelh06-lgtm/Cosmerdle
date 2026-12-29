import { useState } from "react";
import type { SubmitEvent, ChangeEvent } from "react";

export interface GuessContainerProp {
  onGuess: (guess: string) => void;
}

export default function GuessContainer(props: GuessContainerProp) {
  const [input, setInput] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    props.onGuess(input);
    setInput("");
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value);
  }

  return (
    <form className="guess-container" onSubmit={handleSubmit}>
      <input
        className="character-input"
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter a character name..."
        autoComplete="off"
      ></input>
      <button type="submit">Guess</button>
    </form>
  );
}
