import { fetchPortfolioCategory } from '@utils/contentful'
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
  return (
    <>
      <Head>
        <title>{(Array.isArray(category) ? category[0] : String(category)).toUpperCase()} Portfolio - Mario Veltri | Creative Director</title>
        <meta 
          name="description" 
          content={`Explore Mario Veltri's ${category} portfolio featuring professional ${category} projects. Creative Director with 20+ years of experience in digital design.`} 
        />
        <meta 
          name="keywords" 
          content={`Mario Veltri ${category}, ${category} portfolio, ${category} projects, creative director ${category}, professional ${category} design`} 
        />
        <link rel="canonical" href={`https://marioveltri.com/category/${category}`} />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph for Category */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${category.toUpperCase()} Portfolio - Mario Veltri`} />
        <meta property="og:description" content={`Professional ${category} projects by Mario Veltri, Creative Director specializing in digital design and animation.`} />
        <meta property="og:url" content={`https://marioveltri.com/category/${category}`} />
        <meta property="og:site_name" content="Mario Veltri Portfolio" />
        {items.length > 0 && (
          <>
            <meta property="og:image" content={`https:${items[0].fields.coverImage.fields.file.url}`} />
            <meta property="og:image:alt" content={`${category} portfolio by Mario Veltri`} />
          </>
        )}
        
        {/* Twitter Card for Category */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${category.toUpperCase()} Portfolio - Mario Veltri`} />
        <meta name="twitter:description" content={`Professional ${category} projects by Mario Veltri, Creative Director.`} />
        {items.length > 0 && (
          <>
            <meta name="twitter:image" content={`https:${items[0].fields.coverImage.fields.file.url}`} />
            <meta name="twitter:image:alt" content={`${category} portfolio by Mario Veltri`} />
          </>
        )}
        <meta name="twitter:creator" content="@marioveltri" />
        <meta name="twitter:site" content="@marioveltri" />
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
          {items.map((item, i) => {
            return <PortfolioItem item={item as PortfolioItemType} key={i} />
          })}
        </Masonry>
      </main>
    </>
  )
}

export const getStaticProps: GetStaticProps = async (content) => {
  const { category } = content.params
  const categoryString = Array.isArray(category) ? category[0] : category
  const res = await fetchPortfolioCategory(categoryString as Categories)
  const items = await res.map((item) => {
    return {
      id: item.sys.id,
      fields: item.fields,
    }
  })

  return {
    props: {
      items,
      category: categoryString,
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
