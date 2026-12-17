import { memo } from 'react'
import Apple from './apple.jsx'
import headImage from './assets/snake-head.png'

const Cell = memo(function Cell({ isSnake, isHead, isApple, isObstacle, headAngle }) {
  let className = 'snake-cell'
  if (isSnake) className += ' snake-cell-active'
  if (isHead) className += ' snake-head'
  if (isObstacle) className += ' snake-cell-obstacle'
  let cellValue = ''
  if (isApple) cellValue = 'fruit'
  if (isSnake) cellValue = 'snake'
  if (isObstacle) cellValue = 'wall'
  return (
    <div className={className} data-game={cellValue}>
      {isHead && (
        <img className="snake-head-image" src={headImage} alt="" draggable="false"
          style={{ transform: `rotate(${headAngle}deg)` }} />
      )}
      {isApple && <Apple />}
    </div>
  )
})

export default Cell
