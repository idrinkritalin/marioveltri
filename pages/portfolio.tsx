import { fetchEntries } from '@utils/contentful'
import { Container } from '@components/Container/Container'
import styles from '@styles/portfolio.module.scss'

const Portfolio = (props) => {
  return (
    <main className={styles.portfolio}>
      <Container>
        {props.item.map((item, key) => {
          return <p key={key}>{item.title}</p>
        })}
      </Container>
    </main>
  )
}

export async function getStaticProps() {
  const res = await fetchEntries()
  const item = await res.map((item) => {
    return item.fields
  })

  return {
    props: {
      item,
    },
  }
}

export default Portfolio
