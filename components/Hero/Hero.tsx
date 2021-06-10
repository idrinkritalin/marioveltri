import Image from 'next/image'
import classnames from 'classnames'
import { useViewportScroll, motion, useTransform } from 'framer-motion'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { Container } from '@components/Container/Container'
import styles from './hero.module.scss'

export const Hero = () => {
  const { scrollY } = useViewportScroll()
  const y = useTransform(scrollY, [100, 800], [0, 200])
  return (
    <motion.section id="hero" className={styles.wrapper} style={{ y }}>
      <Image
        alt="Hero"
        src="/hero.jpg"
        layout="fill"
        priority
        objectFit="cover"
        quality={70}
      />
      <Container additionalStyles={'fullFlex'}>
        <div className={styles.content}>
          <h1>Mario Veltri: TAILORED DESIGN SOLUTIONS</h1>
          <p className={styles.description}>
            Mario Veltri can provide all services needed by yourself or your
            company to push your image to the next level: logo, adv, webdesign,
            illustrations and so on…
          </p>
          <AnchorLink
            href="#projects"
            className={classnames('linkAsBtn', 'button')}
          >
            TELL ME MORE
          </AnchorLink>
        </div>
      </Container>
    </motion.section>
  )
}
