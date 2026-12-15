import { useEffect, useMemo, useRef } from 'react'
import useApple from './useApple.jsx'
import useSnake from './useSnake.jsx'
import { CELL_SIZE } from './grid.jsx'

function useGame(width, height) {
  const apple = useApple(width, height)
  const snake = useSnake(width, height)
  const viewportRef = useRef(null)


  const grid = useMemo(() => {
    return Array.from(
      { length: width * height },
      (_, index) => ({
        x: index % width,
        y: Math.floor(index / width),
      })
    )
  }, [width, height])

  useEffect(() => {
    const viewport = viewportRef.current

    if (!viewport) {
      return
    }

    viewport.scrollLeft =
      Math.floor(width / 2) * CELL_SIZE - viewport.clientWidth / 2

    viewport.scrollTop =
      Math.floor(height / 2) * CELL_SIZE - viewport.clientHeight / 2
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
      }
    })
  }, [grid, snake])

  const fieldStyle = {
    width: width * CELL_SIZE,
    height: height * CELL_SIZE,
  }

  const gridStyle = {
    gridTemplateColumns: `repeat(${width}, ${CELL_SIZE}px)`,
    gridTemplateRows: `repeat(${height}, ${CELL_SIZE}px)`,
  }

  const appleStyle = {
    left: apple.x * CELL_SIZE,
    top: apple.y * CELL_SIZE,
    width: CELL_SIZE,
    height: CELL_SIZE,
    fontSize: CELL_SIZE * 0.75,
  }

  return {
    cells,
    viewportRef,
    fieldStyle,
    gridStyle,
    appleStyle,
  }
}

export default useGame