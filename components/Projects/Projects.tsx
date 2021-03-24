import { Divider } from './Divider'
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import styles from './projects.module.scss'
import { PortfolioItems } from '@types'

export const Projects = ({ items }: PortfolioItems) => {
  return (
    <section id="projects" className={styles.wrapper}>
      <Divider />
      <ResponsiveMasonry columnsCountBreakPoints={{ 0: 2, 992: 3 }}>
        <Masonry gutter="0">
          {items.map((item, i) => (
            <PortfolioItem item={item} key={i} />
          ))}
        </Masonry>
      </ResponsiveMasonry>
    </section>
  )
}
