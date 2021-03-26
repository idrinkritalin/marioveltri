import { fetchPortfolioCategory } from '@utils/contentful'
import { shuffleArray } from '@utils/shuffleArray'
import { Container } from '@components/Container/Container'
import { Filters } from '@components/Filters/Filters'
import Masonry from 'react-masonry-css'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import styles from '@styles/portfolio.module.scss'
import { GetStaticPaths, GetStaticProps } from 'next'
import { Categories, PortfolioItem as PortfolioItemType } from '@types'

interface CategoryPageProps {
  items: PortfolioItemType[],
  category: Categories
}

const CategoryPage = ({ items, category }: CategoryPageProps) => {
  const shuffledItems = shuffleArray(items)
  return (
    <main className={styles.portfolio}>
      <Container>
        <Filters
          categories={[
            Categories.ANIMATION,
            Categories.GRAPHIC,
            Categories.ILLUSTRATION,
            Categories.UIUX,
          ]}
          activeCategory={category}
        />
        <Masonry
          breakpointCols={{
            default: 3,
            992: 2,
            768: 1,
          }}
          className="masonryGrid"
          columnClassName="masonryColumn"
        >
          {shuffledItems.map((item, i) => {
            return <PortfolioItem item={item as PortfolioItemType} key={i} />
          })}
        </Masonry>
      </Container>
    </main>
  )
}

export const getStaticProps: GetStaticProps = async (content) => {
  const { category } = content.params
  const res = await fetchPortfolioCategory(category as Categories)
  const items = await res.map((item) => {
    return {
      id: item.sys.id,
      fields: item.fields,
    }
  })

  return {
    props: {
      items,
      category
    },
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [
      { params: { category: 'uiux' } },
      { params: { category: 'animation' } },
      { params: { category: 'graphic' } },
      { params: { category: 'illustration' } },
    ],
    fallback: false,
  }
}

export default CategoryPage
