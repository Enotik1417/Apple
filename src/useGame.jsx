import { useMemo } from 'react'
import useSnake from './useSnake.jsx'

function useGame(width, height, speed, difficulty) {
  const {
    snake,
    apple,
    gameOver,
    facing,
    score,
    delay,
  } = useSnake(width, height, speed, difficulty)

  const grid = useMemo(() => {
    return Array.from(
      { length: width * height },
      (_, index) => ({
        x: index % width,
        y: Math.floor(index / width),
      })
    )
  }, [width, height])

  const cells = useMemo(() => {
    const snakeCells = new Set(
      snake.map((segment) => `${segment.x}-${segment.y}`)
    )

    return grid.map((cell) => {
      const key = `${cell.x}-${cell.y}`

      return {
        key,
        isSnake: snakeCells.has(key),
        isHead: cell.x === snake[0].x && cell.y === snake[0].y,
        isApple: apple !== null && cell.x === apple.x && cell.y === apple.y,
      }
    })
  }, [grid, snake, apple])

  const viewportStyle = {
    width: `min(90vw, 600px, ${(70 * width) / height}vh)`,
  }

  const fieldStyle = {
    aspectRatio: `${width} / ${height}`,
    '--apple-size': `${80 / width}cqw`,
  }

  const gridStyle = {
    gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${height}, minmax(0, 1fr))`,
  }

  let headAngle = 0

  if (facing.x === -1) {
    headAngle = 180
  } else if (facing.y === -1) {
    headAngle = -90
  } else if (facing.y === 1) {
    headAngle = 90
  }

  return {
    cells,
    viewportStyle,
    fieldStyle,
    gridStyle,
    gameOver,
    headAngle,
    score,
    delay,
  }
}

export default useGame