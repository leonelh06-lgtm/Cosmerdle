import { useState } from "react";
import type { SubmitEvent, ChangeEvent } from "react";

export default function GuessContainer() {
  const [input, setInput] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log(input);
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
