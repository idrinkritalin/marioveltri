export const shuffleArray = (arr: Array<unknown>) => {
  // During SSR, return original array to prevent hydration mismatch
  if (typeof window === 'undefined') {
    return arr
  }
  
  const shuffledArray = arr
    .map((a) => ({ sort: Math.random(), value: a }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value)
  return shuffledArray
}
