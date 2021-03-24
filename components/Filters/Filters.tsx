import Link from 'next/link'
import classnames from 'classnames'
import styles from './filters.module.scss'
import { Categories } from '@types'

interface FiltersProps {
  categories: Categories[]
  activeCategory?: Categories
}

export const Filters = ({ categories, activeCategory }: FiltersProps) => {
  return (
    <div className={styles.filters}>
      {categories.map((category, i) => (
        <Link key={i} href={`/category/${category}`}>
          <a
            className={classnames(
              activeCategory === category ? styles.isActive : styles.isNotActive
            )}
            href={`/category/${category}`}
          >
            {category}
          </a>
        </Link>
      ))}
    </div>
  )
}
