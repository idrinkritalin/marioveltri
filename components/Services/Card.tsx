import Image from 'next/image'
import { useState } from 'react'
import { motion, useViewportScroll, useTransform } from 'framer-motion'
import styles from './services.module.scss'
interface CardProps {
  title: string
  text: string
  image: string
}

export const Card = ({ title, text, image }: CardProps) => {
  const { scrollYProgress } = useViewportScroll()
  const [, setPositionY] = useState<number>(0)

  scrollYProgress.onChange((y) => setPositionY(y))
  const yPosAnim = useTransform(scrollYProgress, [0, 1], [-10, -150])

  return (
    <div className={styles.card}>
      <Image
        alt={title}
        src={`/${image}`}
        layout="responsive"
        width={381}
        height={252}
      />
      <motion.div className={styles.content} style={{ y: yPosAnim }}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </motion.div>
    </div>
  )
}
