export function getRandomApple(width, height, snake, random, obstacles = []) {
  const occupied = new Set([...snake, ...obstacles].map((cell) => `${cell.x}-${cell.y}`))
  const freeCount = width * height - occupied.size
  if (freeCount <= 0) return null
  let chosenCell = Math.floor(random * freeCount)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!occupied.has(`${x}-${y}`)) {
        if (chosenCell === 0) return { x, y }
        chosenCell--
      }
    }
  }
  return null
}
