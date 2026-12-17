import Cell from './Cell.jsx'
import useGame from './useGame.jsx'

function Game({ width, height, speed, difficulty }) {
  const {
    cells,
    viewportStyle,
    fieldStyle,
    gridStyle,
    gameOver,
    headAngle,
    score,
    delay,
  } = useGame(width, height, speed, difficulty)

  return (
    <>
      <p>
        Яблок съедено: {score} | Шаг: {delay} мс
      </p>

      {gameOver && <h2>Кирилл не скушал все яблочки 😭</h2>}

      <div className="snake-viewport" style={viewportStyle}>
        <div className="snake-field" style={fieldStyle}>
          <div className="snake-grid" style={gridStyle}>
            {cells.map((cell) => (
              <Cell
                key={cell.key}
                isSnake={cell.isSnake}
                isHead={cell.isHead}
                isApple={cell.isApple}
                headAngle={cell.isHead ? headAngle : 0}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Game