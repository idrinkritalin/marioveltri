import { fetchEntries } from '@utils'

const Portfolio = (props) => {
  return (
    <section>
      {props.item.map((item, key) => {
        return <p key={key}>{item.title}</p>
      })}
    </section>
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
