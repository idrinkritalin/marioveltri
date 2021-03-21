import { motion } from 'framer-motion'
import { fetchEntries } from '@utils/contentful'
import { Container } from '@components/Container/Container'
import styles from '@styles/portfolio.module.scss'

const Portfolio = (props) => {
  return (
    <motion.main
      className={styles.portfolio}
      transition={{ duration: 1 }}
      exit={{ opacity: 0 }}
    >
      <Container>
        {props.item.map((item, key) => {
          return <p key={key}>{item.title}</p>
        })}
      </Container>
    </motion.main>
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
