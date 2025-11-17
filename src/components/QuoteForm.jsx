import { useState } from "react";

import "./QuoteForm.css";

const MAX_LENGTH = 20; // Feel free to change the value

function QuoteForm() {
  const [character, setCharacter] = useState("");

  const handleSubmit = event => event.preventDefault();

  const handleChange = event => {
    if (event.target.value.length <= MAX_LENGTH) {
      setCharacter(event.target.value);
    }
  };

  const maximumReached = character.length >= MAX_LENGTH;

  const numRemaining = MAX_LENGTH - character.length;

  return (
    <form className="QuoteForm" onSubmit={handleSubmit}>
      <label htmlFor="character">Character:</label>
      <input
        className={maximumReached ? "length-maximum-reached" : "length-ok"}
        id="name"
        name="character"
        type="text"
        value={character}
        onChange={handleChange}
      />
      <small className="remaining-characters">
        {numRemaining} remaining characters
      </small>
    </form>
  );
}

export default QuoteForm;