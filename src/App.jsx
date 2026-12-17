import Game from './Game.jsx'
import { useState } from 'react'
import './App.css'

function App() {
  const [width, setWidth] = useState('10')
  const [height, setHeight] = useState('10')
  const [speed, setSpeed] = useState('100')
  const [difficulty, setDifficulty] = useState('5')
  const [game, setGame] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()

    setGame((previousGame) => ({
      width: Number(width),
      height: Number(height),
      speed: Number(speed),
      difficulty: Number(difficulty),
      id: previousGame ? previousGame.id + 1 : 1,
    }))
  }

  return (
    <div className="snake-game">
      <h1>Змейка Кирилл</h1>

      <form className="game-form" onSubmit={handleSubmit}>
        <label>
          Ширина:
          <input
            type="number"
            min="1"
            step="1"
            required
            value={width}
            onChange={(event) => setWidth(event.target.value)}
          />
        </label>

        <label>
          Высота:
          <input
            type="number"
            min="1"
            step="1"
            required
            value={height}
            onChange={(event) => setHeight(event.target.value)}
          />
        </label>

        <label>
          Шаг, мс:
          <input
            type="number"
            min="50"
            step="1"
            required
            value={speed}
            onChange={(event) => setSpeed(event.target.value)}
          />
        </label>

        <label>
          Яблок до ускорения:
          <input
            type="number"
            min="1"
            step="1"
            required
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          />
        </label>

        <button type="submit">Создать поле</button>
      </form>

      {game && (
        <Game
          key={game.id}
          width={game.width}
          height={game.height}
          speed={game.speed}
          difficulty={game.difficulty}
        />
      )}
    </div>
  )
}

export default App