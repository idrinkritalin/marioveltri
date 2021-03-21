import Image from 'next/image'
import styles from './services.module.scss'

interface CardProps {
  title: string
  image: string
}

export const Card = ({ title, image }: CardProps) => {
  return (
    <div className={styles.card}>
      <Image
        alt={title}
        src={`/${image}`}
        layout="responsive"
        width={381}
        height={252}
        className={styles.image}
      />
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
