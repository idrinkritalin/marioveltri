import styles from './portfolioItem.module.scss'
import { PortfolioItem as ItemType } from '@types'

interface PortfolioItemProps {
  item: ItemType
}

export const PortfolioItem = ({ item }: PortfolioItemProps) => {
  const {
    title,
    description,
    coverImage,
    image,
    video,
    client,
    website,
    category,
  } = item
  return (
    <div className={styles.item}>
      <img
        key={title}
        alt={title}
        src={coverImage.fields.file.url}
        className={styles.image}
      />
    </div>
  )
}
