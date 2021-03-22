import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { Projects } from '@components/Projects/Projects'
import { Skills } from '@components/Skills/Skills'
import { About } from '@components/About/About'
import { Contacts } from '@components/Contacts/Contacts'

const Home = () => {
  return (
    <motion.main
      exit={{ x: 2000 }}
      initial={{ x: 2000 }}
      animate={{ x: 0 }}
      transition={{ duration: 1 }}
    >
      <Hero />
      <Services />
      <About />
      <Projects />
      <Skills />
      <Contacts />
    </motion.main>
  )
}

export default Home
