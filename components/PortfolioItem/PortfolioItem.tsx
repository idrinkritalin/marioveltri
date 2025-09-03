import { formatDescription } from '@utils/contentful'
import Link from 'next/link'
import Image from 'next/image'
import classnames from 'classnames'
import { useUserAgent } from '@utils/useUserAgent'
import styles from './portfolioItem.module.scss'
import { PortfolioItem as ItemType } from '@types'

interface PortfolioItemProps {
  item: ItemType
}

export const PortfolioItem = ({ item }: PortfolioItemProps) => {
  const { title, description, coverImage } = item.fields
  const formattedDescription = formatDescription(description)
  const userAgent = useUserAgent()
  const MAX_DESC_CHARACTERS = 100
  return (
    <div className={styles.item}>
      <Link 
        href={`/item/${item.id}`}
        className={classnames(!userAgent.isSafari && styles.marginFix)}
        aria-label={`View ${String(title)} project details`}
      >
        <div className={styles.overlay} aria-hidden="true"></div>
        <Image
          alt={`${String(title)} project preview`}
          className={styles.image}
          src={`https:${coverImage.fields.file.url}`}
          width={400}
          height={300}
          sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'cover',
          }}
        />
        <div className={classnames(styles.details, styles.fadeIn)} aria-hidden="true">
          <h3>{String(title)}</h3>
          <p>
            {formattedDescription.substring(0, MAX_DESC_CHARACTERS)}
            {formattedDescription.length > MAX_DESC_CHARACTERS && '...'}
          </p>
        </div>
      </Link>
    </div>
  )
}
