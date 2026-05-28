import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import calculateWinner from './helpers/calculateWinner'
import Board from './components/board/Board'
import GameInfo from './components/game-info/GameInfo'

class Game extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      history: [
        {
          squares: Array(9).fill(null),
        },
      ],
      stepNumber: 0,
      xIsNext: true,
    }
  }

  handleClick(i) {
    const history = this.state.history.slice(0, this.state.stepNumber + 1)
    const current = history[history.length - 1]
    const squares = current.squares.slice()
    if (calculateWinner(squares) || squares[i]) {
      return
    }
    squares[i] = this.state.xIsNext ? 'X' : 'O'
    this.setState({
      history: history.concat([
        {
          squares: squares,
        },
      ]),
      stepNumber: history.length,
      xIsNext: !this.state.xIsNext,
    })
  }

  jumpTo(step) {
    console.log(step)
    this.setState({
      stepNumber: step,
      xIsNext: step % 2 === 0,
    })
  }

  render() {
    const history = this.state.history
    const current = history[this.state.stepNumber]
    const winner = calculateWinner(current.squares)
    let status
    if (winner) {
      status = 'Winner: ' + winner
    } else {
      status = 'Next player: ' + (this.state.xIsNext ? 'X' : 'O')
    }
    return (
      <React.Fragment data-c2c="index.js|React.Fragment#41" >
        <div data-c2c="index.js|div#37"  className="title">
          <div data-c2c="index.js|div#38"  className="shadow"></div>
          <h1 data-c2c="index.js|h1#39" >Tic Tac Toe</h1>
        </div>
        <section data-c2c="index.js|section#40"  className="game">
         
          <Board  //es el tablero 
            squares={current.squares}
            onClick={(i) => this.handleClick(i)}
            jumpTo={(i) => this.jumpTo(i)}
          />
           <GameInfo  //son los austronautas
            status={status}
            winner={winner}
            xIsNext={this.state.xIsNext}
          />
          <button
          /* Botón para redirigir a Wikipedia */
    onClick={() => window.location.href = "https://es.wikipedia.org/wiki/Tres_en_l%C3%ADnea"}
    style={{
      marginTop: "20px",
      padding: "10px 20px",
      fontSize: "16px",
      cursor: "pointer"
    }}
>
  REGLAS DEL JUEGO
</button>

        </section>
      </React.Fragment>
    )
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<Router basename={process.env.REACT_APP_URI}>
  <Routes>
    <Route path="/" element={<Game />} />
  </Routes>
</Router>)
