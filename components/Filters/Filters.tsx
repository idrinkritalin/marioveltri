import Link from 'next/link'
import classnames from 'classnames'
import styles from './filters.module.scss'
import { Categories } from '@types'

interface FiltersProps {
  categories: Categories[]
  activeCategory?: Categories
  isPortfolio?: boolean
}

export const Filters = ({
  categories,
  activeCategory,
  isPortfolio,
}: FiltersProps) => {
  return (
    <div className={styles.filters}>
      {categories.map((category, i) => (
        <Link key={i} href={isPortfolio ? `category/${category}` : category}>
          <a
            className={classnames(
              activeCategory === category ? styles.isActive : styles.isNotActive
            )}
            href={isPortfolio ? `category/${category}` : category}
          >
            {category}
          </a>
        </Link>
      ))}
    </div>
  )
}
