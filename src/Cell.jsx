import { memo } from 'react'

const Cell = memo(function Cell({ isSnake }) {
  return (
    <div className={isSnake ? 'snake-cell snake-cell-active' : 'snake-cell'}>
    </div>
  )
})

export default Cell