import classnames from 'classnames'
import { Container } from '@components/Container/Container'
import { Divider } from './Divider'
import styles from './projects.module.scss'

export const Projects = () => {
  return (
    <section id="projects" className={styles.wrapper}>
      <Divider />
      <Container additionalStyles={classnames(styles.projects)}>
        <p>masonry</p>
      </Container>
    </section>
  )
}
