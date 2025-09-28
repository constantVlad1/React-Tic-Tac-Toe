import { useState } from "react";

export default function Player( { initialName, symbol}) {
  const [playerName, setPlayerName] = useState(initialName);

  const [isEditing, setIsEditing] = useState(false);
  {/* {isEditing ? (
    <input placeholder="Your name" ></input> === My solution
  ) : (
  <span className="player-name">{name}</span>
  )} */}

  function handleEditClick() {
    setIsEditing((editing) => !editing);
  }

  function handleChange(event) {
    console.log(event.target.vale);
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;
  // let btnCaption = 'Edit';

  if(isEditing) {
    editablePlayerName = <input type="text" required value={playerName} onChange={handleChange}/>;
    // btnCaption = 'Save'
  }

  return (
    <li>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  )
}