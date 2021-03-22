import { motion } from 'framer-motion'
import { fetchEntries } from '@utils/contentful'
import { Container } from '@components/Container/Container'
import styles from '@styles/portfolio.module.scss'

const Portfolio = (props) => {
  return (
    <motion.main
      className={styles.portfolio}
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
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
