import classnames from 'classnames'
import { Container } from '@components/Container/Container'
import { Card } from './Card'
import styles from './services.module.scss'

export const Services = () => {
  const items = [
    { title: 'Brand Image Management', image: 'brand_management.jpg' },
    { title: 'Game Assets Development', image: 'game_development.jpg' },
    { title: 'VG Pipeline and VFX', image: 'vg_pipeline.jpg' },
  ]

  return (
    <section className={styles.wrapper}>
      <Container additionalStyles={classnames(styles.services)}>
        {items.map((item, i) => {
          return <Card key={i} title={item.title} image={item.image} />
        })}
      </Container>
    </section>
  )
}
