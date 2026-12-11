import { useState, type ComponentProps } from 'react'

// Размер задаёт контейнер, поэтому отсутствующее фото не сдвигает контент.
export function ClubImage(props: ComponentProps<'img'>) {
  const [unavailable, setUnavailable] = useState(false)

  return unavailable ? null : <img {...props} onError={() => setUnavailable(true)} />
}
