export function createObstacles(width, height, snake) {
  const occupied = new Set(snake.map((part) => `${part.x}-${part.y}`))
  const free = []
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!occupied.has(`${x}-${y}`)) free.push({ x, y })
    }
  }
  const count = Math.min(Math.floor(width * height * 0.1), Math.max(0, free.length - 1))
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (free.length - i))
    ;[free[i], free[j]] = [free[j], free[i]]
  }
  return free.slice(0, count)
}
