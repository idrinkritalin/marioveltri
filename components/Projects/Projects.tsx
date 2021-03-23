import { Divider } from './Divider'
import { MasonryWrapper } from '@components/Masonry/MasonryWrapper'
import styles from './projects.module.scss'
import { PortfolioItems } from '@types'

export const Projects = ({ items }: PortfolioItems) => {
  return (
    <section id="projects" className={styles.wrapper}>
      <Divider />
      <MasonryWrapper items={items} />
    </section>
  )
}
