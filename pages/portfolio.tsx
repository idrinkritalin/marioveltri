import { motion } from 'framer-motion'
import { fetchEntries } from '@utils/contentful'

const Portfolio = (props) => {
  return (
    <motion.section exit={{ opacity: 0 }}>
      {props.item.map((item, key) => {
        return <p key={key}>{item.title}</p>
      })}
    </motion.section>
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
