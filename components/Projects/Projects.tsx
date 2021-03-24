import { Divider } from './Divider'
import Masonry from 'react-masonry-css'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import styles from './projects.module.scss'
import { PortfolioItems } from '@types'

export const Projects = ({ items }: PortfolioItems) => {
  return (
    <section id="projects" className={styles.wrapper}>
      <Divider />
      <Masonry
        breakpointCols={{
          default: 3,
          992: 2,
        }}
        className={styles.grid}
        columnClassName={styles.column}
      >
        {items.map((item, i) => (
          <PortfolioItem item={item} key={i} />
        ))}
      </Masonry>
    </section>
  )
}
