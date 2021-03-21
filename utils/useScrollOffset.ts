import { useState, useEffect } from 'react'

export const useScrollOffset = () => {
  const [scrollOffset, setScrollOffset] = useState({
    offset: undefined,
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setScrollOffset({
          offset: window.pageYOffset,
        })
      }

      window.addEventListener('scroll', handleScroll)

      handleScroll()

      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  return scrollOffset
}
