import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { Skills } from '@components/Skills/Skills'
import { About } from '@components/About/About'

const Home = () => {
  return (
    <motion.main exit={{ opacity: 0 }}>
      <Hero />
      <Services />
      <About />
      <Skills />
    </motion.main>
  )
}

export default Home
