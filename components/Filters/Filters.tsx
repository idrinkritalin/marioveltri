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
        <p key={i}>{category}</p>
      ))}
    </div>
  )
}
