import { useState } from 'react'

function useApple(width, height) {
  const [apple] = useState(() => ({
    x: Math.floor(Math.random() * width),
    y: Math.floor(Math.random() * height),
  }))

  return apple
}

export default useApple