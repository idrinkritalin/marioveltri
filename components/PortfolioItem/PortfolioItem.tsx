import Link from 'next/link'
import classnames from 'classnames'
import styles from './portfolioItem.module.scss'
import { PortfolioItem as ItemType } from '@types'

interface PortfolioItemProps {
  item: ItemType
}

export const PortfolioItem = ({ item }: PortfolioItemProps) => {
  const { title, description, coverImage } = item
  const maxDescriptionCharacters = 200
  return (
    <div className={styles.item}>
      <Link href="/">
        <a href="/">
          <div className={styles.overlay}></div>
          <img
            alt={title}
            className={styles.image}
            src={coverImage.fields.file.url}
          />
          <div className={classnames(styles.details, styles.fadeIn)}>
            <h3>{title}</h3>
            <p>
              {description.content[0].content[0].value.substring(
                0,
                maxDescriptionCharacters
              )}
              {description.content[0].content[0].value.length >
                maxDescriptionCharacters && '...'}
            </p>
          </div>
        </a>
      </Link>
    </div>
  )
}
