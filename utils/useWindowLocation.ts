import { useState, useEffect } from 'react'

export const useWindowLocation = () => {
  const [location, setLocation] = useState({
    location: undefined,
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setLocation({
        location: window.location.href,
      })
    }
  }, [])
  return location
}
