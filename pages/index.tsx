import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'

const Home = () => {
  return (
    <motion.main exit={{ opacity: 0 }}>
      <Hero />
    </motion.main>
  )
}

export default Home
