import { useState } from "react";
import { femaleCharacters, maleCharacters } from "./characters";

export default function CharacterSelect({ onSelect, onLogout, user }) {
  const [gender, setGender] = useState("female");
  const [selectedId, setSelectedId] = useState(null);

  const chars = gender === "female" ? femaleCharacters : maleCharacters;

  function handleSelect(char) {
    setSelectedId(char.uuid);
    setTimeout(() => onSelect(char), 400);
  }

  return (
    <div className="select-screen">
      <div className="select-header">
        <div>
          <h1 className="title">SELECT YOUR COMPANION</h1>
          <p className="subtitle">Sino ang gusto mong makausap?</p>
        </div>
        <div className="select-header-right">
          <span className="select-user">{user?.username}</span>
          <button className="logout-btn" onClick={onLogout}>
            ⬪ LOGOUT
          </button>
        </div>
      </div>

      <div className="gender-tabs">
        <button
          className={`tab ${gender === "female" ? "active" : ""}`}
          onClick={() => setGender("female")}
        >
          AI Girlfriend
        </button>
        <button
          className={`tab ${gender === "male" ? "active" : ""}`}
          onClick={() => setGender("male")}
        >
          AI Boyfriend
        </button>
      </div>

      <div className="character-grid">
        {chars.map((char) => (
          <button
            key={char.uuid}
            className={`character-card ${selectedId === char.uuid ? "selected" : ""}`}
            onClick={() => handleSelect(char)}
            disabled={selectedId !== null}
          >
            <div className="portrait-wrapper">
              <img
                src={`/characters/${char.uuid}.png`}
                alt={char.name}
                className="portrait"
                loading="lazy"
              />
              <div className="portrait-overlay">
                <span className="select-hint">TALK</span>
              </div>
            </div>
            <span className="char-name">{char.name}</span>
            <span className="char-name-jp">{char.nameJp}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
