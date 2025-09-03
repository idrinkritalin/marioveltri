import Head from 'next/head'
import { fetchPortfolioItems } from '@utils/contentful'
import { shuffleArray } from '@utils/shuffleArray'
import { Container } from '@components/Container/Container'
import { Filters } from '@components/Filters/Filters'
import Masonry from 'react-masonry-css'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import styles from '@styles/portfolio.module.scss'
import { GetStaticProps } from 'next'
import { Categories, PortfolioItem as PortfolioItemType } from '@types'

const Portfolio = ({ items }) => {
  const shuffledItems = shuffleArray(items)
  return (
    <>
      <Head>
        <title>Portfolio - Mario Veltri | Creative Director & UI/UX Designer</title>
        <meta 
          name="description" 
          content="Explore Mario Veltri's portfolio featuring UI/UX design, graphic design, animation, and digital art projects. 20+ years of creative excellence." 
        />
        <meta 
          name="keywords" 
          content="Mario Veltri portfolio, UI/UX design portfolio, graphic design work, animation projects, creative director portfolio, digital art, brand design examples" 
        />
        <link rel="canonical" href="https://marioveltri.com/portfolio" />
        
        {/* Open Graph for Portfolio */}
        <meta property="og:title" content="Portfolio - Mario Veltri | Creative Director & UI/UX Designer" />
        <meta property="og:description" content="Explore Mario Veltri's portfolio featuring UI/UX design, graphic design, animation, and digital art projects." />
        <meta property="og:url" content="https://marioveltri.com/portfolio" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card for Portfolio */}
        <meta name="twitter:title" content="Portfolio - Mario Veltri | Creative Director" />
        <meta name="twitter:description" content="Explore Mario Veltri's portfolio featuring UI/UX design, graphic design, animation, and digital art projects." />
      </Head>
      <main id="main" className={styles.portfolio}>
      <Container additionalStyles={styles.wrapper}>
        <Filters
          categories={[
            Categories.ANIMATION,
            Categories.GRAPHIC,
            Categories.ILLUSTRATION,
            Categories.UIUX,
          ]}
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

export const getStaticProps: GetStaticProps = async () => {
  const res = await fetchPortfolioItems()
  const items = await res.map((item) => {
    return {
      id: item.sys.id,
      fields: item.fields,
    }
  })

  return {
    props: {
      items,
    },
  }
}

export default Portfolio
