import { fetchPortfolioItems, fetchPortfolioItem } from '@utils/contentful'
import { Container } from '@components/Container/Container'
import { GetStaticPaths, GetStaticProps } from 'next'
import { PortfolioItem } from '@types'

const ItemPage = ({ fields }: PortfolioItem) => {
  const { title, description } = fields
  return (
    <main>
      <Container>
        <h1>{title}</h1>
        <p>{description.content[0].content[0].value}</p>
      </Container>
    </main>
  )
}

export const getStaticProps: GetStaticProps = async (content) => {
  const res = await fetchPortfolioItem(content.params.id as string)

  return {
    props: {
      fields: res.fields,
    },
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetchPortfolioItems()

  const paths = res.map(({ sys: { id } }) => ({ params: { id } }))

  return {
    paths,
    fallback: false,
  }
}

export default ItemPage
