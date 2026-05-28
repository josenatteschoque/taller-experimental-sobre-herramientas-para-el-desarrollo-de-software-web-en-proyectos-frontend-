import Square from '../square/Square'

const Board = ({ squares, onClick, jumpTo }) => {
  const renderSquare = (i) => {
    return <Square value={squares[i]} onClick={() => onClick(i)} />
  }
  return (
    <section data-c2c="Board.js|section#21"  className="game-section">
      <section data-c2c="Board.js|section#22"  className="game-board">
        <section data-c2c="Board.js|section#23"  className="board-row">
          {renderSquare(0)}
          {renderSquare(1)}
          {renderSquare(2)}
        </section>
        <section data-c2c="Board.js|section#24"  className="board-row">
          {renderSquare(3)}
          {renderSquare(4)}
          {renderSquare(5)}
        </section>
        <section data-c2c="Board.js|section#25"  className="board-row">
          {renderSquare(6)}
          {renderSquare(7)}
          {renderSquare(8)}
        </section>
      </section>
      <button data-c2c="Board.js|button#26"  className="restart" onClick={() => jumpTo(0)}>
        Restart the game
      </button>
    </section>
  )
}

export default Board
