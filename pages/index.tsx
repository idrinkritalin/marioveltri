import { fetchPortfolioItem, fetchPortfolioItems } from '@utils/contentful'
import { Hero } from '@components/Hero/Hero'
import { Services } from '@components/Services/Services'
import { Projects } from '@components/Projects/Projects'
import { Skills } from '@components/Skills/Skills'
import { About } from '@components/About/About'
import { Contacts } from '@components/Contacts/Contacts'
import { GetStaticProps } from 'next'
import { PortfolioItems } from '@types'

const Home = ({ items }: PortfolioItems) => {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Projects items={items} />
      <Skills />
      <Contacts />
    </main>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const first = await fetchPortfolioItem('3XsUuE0HVYygx1TfFPy39b')
  const second = await fetchPortfolioItem('x1CApOVoRrgp6laxKq2hO')
  const third = await fetchPortfolioItem('2xcKIFxBNYHwZZ2VCHq8ej')
  const fourth = await fetchPortfolioItem('2pFWtC6KBLnGGeU8QjMiNA')
  const fifth = await fetchPortfolioItem('X5JZjgbbhJ9ZANYD7hriJ')
  const sixth = await fetchPortfolioItem('65MsPgfXCD8xphnYi3q4hT')
  const selectedItems = [first, second, third, fourth, fifth, sixth]

  const items = selectedItems.map((item) => {
    return {
      id: item.sys.id,
      fields: item.fields,
    }
  })

  return {
    props: {
      items,
    },
  }
}

export default Home
