import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import classnames from 'classnames'
import styles from './filters.module.scss'
import { Categories } from '@types'

interface FiltersProps {
  categories: Categories[]
  activeCategory?: Categories
}

export const Filters = ({ categories, activeCategory }: FiltersProps) => {
  const router = useRouter()
  const [isPortfolioPage, setIsPortfolioPage] = useState(false) // Default to false for SSR consistency
  
  useEffect(() => {
    setIsPortfolioPage(router.pathname === '/portfolio')
  }, [router.pathname])
  
  return (
    <div className={styles.filters}>
      <Link 
        href="/portfolio"
        className={classnames(
          isPortfolioPage
            ? styles.isActive
            : styles.isNotActive
        )}
      >
        all
      </Link>
      {categories.map((category, i) => (
        <Link 
          key={i} 
          href={`/category/${category}`}
          className={classnames(
            activeCategory === category ? styles.isActive : styles.isNotActive
          )}
        >
          {category}
        </Link>
      ))}
    </div>
  )
}
