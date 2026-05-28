import React from 'react'

const Moves = ({ history, jumpTo }) => {
  const moves = history.map((step, move) => {
    const desc = move ? 'Go to move #' + move : 'Go to game start'
    return (
      <li data-c2c="Moves.js|li#33"  key={move}>
        <button data-c2c="Moves.js|button#34"  onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    )
  })
  return <React.Fragment data-c2c="Moves.js|React.Fragment#35" >{moves}</React.Fragment>
}

export default Moves
