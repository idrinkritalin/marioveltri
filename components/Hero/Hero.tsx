import Image from 'next/image'
import { Container } from '@components/Container/Container'
import styles from './hero.module.scss'

export const Hero = () => {
  return (
    <section className={styles.wrapper}>
      <Image
        alt="Hero"
        src="/hero.jpg"
        layout="fill"
        objectFit="cover"
        quality={80}
      />
      <Container additionalStyles={'fullFlex'}>
        <div className={styles.content}>
          <h1>TAILORED DESIGN SOLUTIONS</h1>
          <p className={styles.description}>
            All services needed by yourself or your company to push your image
            to the next level: logo, adv, webdesign, illustrations and so on…
          </p>
          <a href="/" className="linkAsBtn">
            TELL ME MORE
          </a>
        </div>
      </Container>
    </section>
  )
}
