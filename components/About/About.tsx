import Image from 'next/image'
import classnames from 'classnames'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { Container } from '@components/Container/Container'
import styles from './about.module.scss'

export const About = () => {
  return (
    <section id="about" className={styles.wrapper}>
      <Container additionalStyles={classnames(styles.about)}>
        <div className={styles.bio}>
          <h3 className={styles.pre}>ABOUT ME</h3>
          <h2 className={styles.title}>Who I am and what I do</h2>
          <p>
            My professional path has lead me thought many fields from publishing
            to illustration, 3D, interface design, CG and VFX. I am very open
            minded, versatile and hardworking. What I love the most is
            developing my skills, being productive and work in synergy with the
            team members. By using different knowledges from my areas of
            expertise, I love to find solutions outside the schemes and to
            overcome technical limitations. I think the perfect artist must not
            have any wall between his brain/soul and his final result.
          </p>
          <AnchorLink
            href="#contacts"
            className={classnames('linkAsBtn', 'button')}
          >
            CONTACT ME
          </AnchorLink>
        </div>
        <div className={styles.image}>
          <Image
            alt="Mario Veltri"
            src={`/mario_veltri.jpg`}
            layout="responsive"
            width={430}
            height={646}
          />
        </div>
      </Container>
    </section>
  )
}
