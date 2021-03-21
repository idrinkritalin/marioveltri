import { useScrollOffset } from '@utils/useScrollOffset'
import { motion } from 'framer-motion'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { IconArrowUp } from '@components/Icons/IconArrowUp'
import styles from './scrollTop.module.scss'

export const ScrollTop = () => {
  const scrollOffset = useScrollOffset().offset
  const isVisible = scrollOffset > 500
  return (
    <motion.div
      className={styles.scrollTop}
      initial={{ x: 200 }}
      animate={isVisible ? { x: 0, rotate: 360 } : { x: 200, rotate: 0 }}
      transition={{ duration: 1 }}
    >
      <AnchorLink href="#header" className={styles.icon}>
        <IconArrowUp />
      </AnchorLink>
    </motion.div>
  )
}
