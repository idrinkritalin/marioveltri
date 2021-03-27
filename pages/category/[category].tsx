import { fetchPortfolioCategory } from '@utils/contentful'
import { shuffleArray } from '@utils/shuffleArray'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { Container } from '@components/Container/Container'
import { Filters } from '@components/Filters/Filters'
import Masonry from 'react-masonry-css'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import styles from '@styles/portfolio.module.scss'
import { GetStaticPaths, GetStaticProps } from 'next'
import { Categories, PortfolioItem as PortfolioItemType } from '@types'

interface CategoryPageProps {
  items: PortfolioItemType[]
  category: Categories
}

const CategoryPage = ({ items, category }: CategoryPageProps) => {
  const router = useRouter()
  const { fields } = items[0]
  const shuffledItems = shuffleArray(items)
  return (
    <>
      <Head>
        <title>Portfolio / {category.toUpperCase()}</title>
        <meta property="og:title" content={fields.title} />
        <meta
          property="og:description"
          content={fields.description.content[0].content.value}
        />
        <meta property="og:image" content={fields.coverImage.fields.file.url} />
        <meta property="og:url" content={router.pathname} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={router.pathname} />
        <meta property="twitter:title" content={fields.title} />
        <meta
          property="twitter:description"
          content={fields.description.content[0].content.value}
        />
        <meta
          property="twitter:image"
          content={fields.coverImage.fields.file.url}
        />
      </Head>
      <main className={styles.portfolio}>
        <Container additionalStyles={styles.wrapper}>
          <Filters
            categories={[
              Categories.ANIMATION,
              Categories.GRAPHIC,
              Categories.ILLUSTRATION,
              Categories.UIUX,
            ]}
            activeCategory={category}
          />
        </Container>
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
      </main>
    </>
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
      category,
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
