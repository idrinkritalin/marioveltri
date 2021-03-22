import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { Projects } from '@components/Projects/Projects'
import { Skills } from '@components/Skills/Skills'
import { About } from '@components/About/About'
import { Contacts } from '@components/Contacts/Contacts'

const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Projects />
      <Skills />
      <Contacts />
    </main>
  )
}

export default Home
