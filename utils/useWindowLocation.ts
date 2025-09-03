import { useState, useEffect } from 'react'

export const useWindowLocation = () => {
  const [location, setLocation] = useState({
    location: '', // Default to empty string for SSR consistency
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
