// Выбираем случайную клетку, которую не занимает змейка.
export function getRandomApple(width, height, snake, random) {
  const occupiedCells = new Set(
    snake.map((segment) => `${segment.x}-${segment.y}`)
  )

  const freeCount = width * height - occupiedCells.size

 
  if (freeCount <= 0) {
    return null
  }

  let chosenCell = Math.floor(random * freeCount)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!occupiedCells.has(`${x}-${y}`)) {
        if (chosenCell === 0) {
          return { x, y }
        }

        chosenCell--
      }
    }
  }
}