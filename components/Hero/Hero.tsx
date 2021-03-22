import Image from 'next/image'
import classnames from 'classnames'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { Container } from '@components/Container/Container'
import styles from './hero.module.scss'

export const Hero = () => {
  return (
    <section id="hero" className={styles.wrapper}>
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
          <h1>TAILORED DESIGN SOLUTIONS</h1>
          <p className={styles.description}>
            All services needed by yourself or your company to push your image
            to the next level: logo, adv, webdesign, illustrations and so on…
          </p>
          <AnchorLink
            href="#projects"
            className={classnames('linkAsBtn', 'button')}
          >
            TELL ME MORE
          </AnchorLink>
        </div>
      </Container>
    </section>
  )
}
