import { useEffect, useRef, useState } from 'react'
import { getRandomApple } from './useApple.jsx'

function useSnake(width, height, speed, difficulty) {
  const [gameState, setGameState] = useState(() => {
    const initialSnake = [
      {
        x: Math.floor(width / 2),
        y: Math.floor(height / 2),
      },
    ]

    return {
      snake: initialSnake,
      apple: getRandomApple(width, height, initialSnake, Math.random()),
      gameOver: false,
      facing: { x: 1, y: 0 },
      score: 0,
    }
  })

  const direction = useRef({ x: 1, y: 0 })
  const lastDirection = useRef({ x: 1, y: 0 })

  const accelerationCount = Math.floor(gameState.score / difficulty)
  const delay = Math.max(50, speed - accelerationCount * 10)

  useEffect(() => {
    function handleKeyDown(event) {

      const target = event.target

      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }

      let newDirection

      switch (event.key) {
        case 'ArrowUp':
          newDirection = { x: 0, y: -1 }
          break

        case 'ArrowDown':
          newDirection = { x: 0, y: 1 }
          break

        case 'ArrowLeft':
          newDirection = { x: -1, y: 0 }
          break

        case 'ArrowRight':
          newDirection = { x: 1, y: 0 }
          break

        default:
          return
      }

      event.preventDefault()


      const isOpposite =
        newDirection.x === -lastDirection.current.x &&
        newDirection.y === -lastDirection.current.y

      if (isOpposite) {
        return
      }

      direction.current = newDirection
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const timerId = setInterval(() => {
      const currentDirection = direction.current
      lastDirection.current = currentDirection

      const random = Math.random()

      setGameState((currentGame) => {
        if (currentGame.gameOver) {
          return currentGame
        }

        const { snake, apple } = currentGame
        const head = snake[0]

        const newHead = {
          x: head.x + currentDirection.x,
          y: head.y + currentDirection.y,
        }

        const hitWall =
          newHead.x < 0 ||
          newHead.x >= width ||
          newHead.y < 0 ||
          newHead.y >= height

        if (hitWall) {
          return {
            ...currentGame,
            gameOver: true,
          }
        }

        const ateApple =
          apple !== null &&
          newHead.x === apple.x &&
          newHead.y === apple.y

        const bodyToCheck = ateApple ? snake : snake.slice(0, -1)

         const hitSnake = snake.some(
       (segment) => segment.x === newHead.x && segment.y === newHead.y
              )
        if (hitSnake) {
          return {
            ...currentGame,
            gameOver: true,
          }
        }

        if (ateApple) {
          const newSnake = [newHead, ...snake]

          return {
            ...currentGame,
            snake: newSnake,
            apple: getRandomApple(width, height, newSnake, random),
            facing: currentDirection,
            score: currentGame.score + 1,
          }
        }

        return {
          ...currentGame,
          snake: [newHead, ...snake.slice(0, -1)],
          facing: currentDirection,
        }
      })
    }, delay)

    return () => {
      clearInterval(timerId)
    }
  }, [width, height, delay])

  return {
    ...gameState,
    delay,
  }
}

export default useSnake



