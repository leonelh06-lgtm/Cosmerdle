import { useState } from "react";
import type { ChangeEvent } from "react";

export default function BookSelection() {
  const [booksRead, setBooksRead] = useState<string[]>([]);
  function handleSelect(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.checked == true) {
      setBooksRead([...booksRead, event.target.value]);
    } else {
      setBooksRead(booksRead.filter((book) => book != event.target.value));
    }
  }

  console.log(booksRead);

  return (
    <>
      <h2>Select Completed Books</h2>
      <div className="cosmere-container">
        <div className="series-container">
          <h3>Mistborn Era 1</h3>
          <div className="book-container">
            <input
              type="checkbox"
              id="final-empire"
              value="final-empire"
              onChange={handleSelect}
            />
            <label htmlFor="final-empire">The Final Empire</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="well-of-acension"
              value="well-of-acension"
              onChange={handleSelect}
            />
            <label htmlFor="well-of-acension">The Well of Acension</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="hero-of-ages"
              value="hero-of-ages"
              onChange={handleSelect}
            />
            <label htmlFor="hero-of-ages">The Hero of Ages</label>
          </div>
        </div>
        <div className="series-container">
          <h3>Mistborn Era 2</h3>
          <div className="book-container">
            <input
              type="checkbox"
              id="alloy-of-law"
              value="alloy-of-law"
              onChange={handleSelect}
            />
            <label htmlFor="alloy-of-law">The Alloy of Law</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="shadows-of-self"
              value="shadows-of-self"
              onChange={handleSelect}
            />
            <label htmlFor="shadows-of-self">Shadows of Self</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="bands-of-mourning"
              value="bands-of-mourning"
              onChange={handleSelect}
            />
            <label htmlFor="bands-of-mourning">The Bands of Mourning</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="lost-metal"
              value="lost-metal"
              onChange={handleSelect}
            />
            <label htmlFor="lost-metal">The Lost Metal</label>
          </div>
        </div>
        <div className="series-container">
          <h3>Mistborn Novellas</h3>
          <div className="book-container">
            <input
              type="checkbox"
              id="eleventh-metal"
              value="eleventh-metal"
              onChange={handleSelect}
            />
            <label htmlFor="eleventh-metal">The Eleventh Metal</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="secret-history"
              value="secret-history"
              onChange={handleSelect}
            />
            <label htmlFor="secret-history">Mistborn: Secret History</label>
          </div>
        </div>
        <div className="series-container">
          <h3>Stormlight Archive</h3>
          <div className="book-container">
            <input
              type="checkbox"
              id="way-of-kings"
              value="way-of-kings"
              onChange={handleSelect}
            />
            <label htmlFor="way-of-kings">The Way of Kings</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="words-of-radiance"
              value="words-of-radiance"
              onChange={handleSelect}
            />
            <label htmlFor="words-of-radiance">Words of Radiance</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="oathbringer"
              value="oathbringer"
              onChange={handleSelect}
            />
            <label htmlFor="oathbringer">Oathbringer</label>
          </div>
          <div className="book-container">
            <input
              type="checkbox"
              id="rhythm-of-war"
              value="rhythm-of-war"
              onChange={handleSelect}
            />
            <label htmlFor="rhythm-of-war">Rhythm of War</label>
          </div>
        </div>
      </div>
      <button className="book-button" type="button">
        Apply Selection
      </button>
    </>
  );
}
