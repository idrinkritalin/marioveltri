import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { About } from '@components/About/About'

const Home = () => {
  return (
    <motion.main transition={{ delay: 0.5 }} exit={{ opacity: 0 }}>
      <Hero />
      <About />
      <Services />
    </motion.main>
  )
}

export default Home
