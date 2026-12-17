import { memo } from 'react'
import Apple from './apple.jsx'

const Cell = memo(function Cell({ isSnake, isHead, isApple }) {
  let className = 'snake-cell'

  if (isSnake) {
    className += ' snake-cell-active'
  }

  if (isHead) {
    className += ' snake-head'
  }

  let cellValue = ''

  if (isApple) {
    cellValue = 'fruit'
  }

  if (isSnake) {
    cellValue = 'snake'
  }

  return (
    <div className={className} data-game={cellValue}>
      {isApple && <Apple />}
    </div>
  )
})

export default Cell