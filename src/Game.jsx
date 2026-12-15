import Cell from './Cell.jsx'
import useGame from './useGame.jsx'

function Game({ width, height }) {
  const {
    cells,
    viewportRef,
    fieldStyle,
    gridStyle,
    appleStyle,
  } = useGame(width, height)

  return (
    <div className="snake-viewport" ref={viewportRef}>
      <div className="snake-field" style={fieldStyle}>
        <div className="snake-grid" style={gridStyle}>
          {cells.map((cell) => (
            <Cell
              key={cell.key}
              isSnake={cell.isSnake}
            />
          ))}
        </div>

        <div className="snake-apple" style={appleStyle}>
          🍎
        </div>
      </div>
    </div>
  )
}

export default Game