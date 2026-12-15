import { useEffect, useRef, useState } from 'react'

function useSnake(width, height) {
  const [snake, setSnake] = useState([
    {
      x: Math.floor(width / 2),
      y: Math.floor(height / 2),
    },
  ])

  const direction = useRef({ x: 1, y: 0 })

  useEffect(() => {
    function handleKeyDown(event) {
      switch (event.key) {
        case 'ArrowUp':
          direction.current = { x: 0, y: -1 }
          break

        case 'ArrowDown':
          direction.current = { x: 0, y: 1 }
          break

        case 'ArrowLeft':
          direction.current = { x: -1, y: 0 }
          break

        case 'ArrowRight':
          direction.current = { x: 1, y: 0 }
          break

        default:
          return
      }

      event.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const timerId = setInterval(() => {
      const currentDirection = direction.current

      setSnake((currentSnake) => {
        const head = currentSnake[0]

        const newHead = {
          x: head.x + currentDirection.x,
          y: head.y + currentDirection.y,
        }

        if (
          newHead.x < 0 ||
          newHead.x >= width ||
          newHead.y < 0 ||
          newHead.y >= height
        ) {
          return currentSnake
        }

        return [newHead, ...currentSnake.slice(0, -1)]
      })
    }, 100)

    return () => clearInterval(timerId)
  }, [width, height])

  return snake
}

export default useSnake