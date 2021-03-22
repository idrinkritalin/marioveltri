import { fetchResume } from '@utils/contentful'
import { motion } from 'framer-motion'
import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { Skills } from '@components/Skills/Skills'
import { About } from '@components/About/About'

interface HomeProps {
 resumeLink: string
}

const Home = ({ resumeLink }: HomeProps) => {
  return (
    <motion.main exit={{ opacity: 0 }}>
      <Hero />
      <Services />
      <About />
      <Skills resumeLink={resumeLink} />
    </motion.main>
  )
}

export async function getStaticProps() {
  const res = await fetchResume()
  return {
    props: {
      resumeLink: res,
    },
  }
}

export default Home
