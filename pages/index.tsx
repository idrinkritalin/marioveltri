import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'

const Home = () => {
  return (
    <motion.section exit={{ opacity: 0 }}>
      <Hero />
    </motion.section>
  )
}

export default Home
