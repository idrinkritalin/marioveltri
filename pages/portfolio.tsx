import { fetchPortfolioItems } from '@utils/contentful'
import { Container } from '@components/Container/Container'
import styles from '@styles/portfolio.module.scss'

const Portfolio = ({ items }) => {
  return (
    <main className={styles.portfolio}>
      <Container>
        {items.map((item, key) => {
          return <p key={key}>{item.title}</p>
        })}
      </Container>
    </main>
  )
}

export async function getStaticProps() {
  const res = await fetchPortfolioItems()
  const items = await res.map((item) => {
    return item.fields
  })

  return {
    props: {
      items,
    },
  }
}

export default Portfolio
