import { Container } from '@components/Container/Container'
import { IconFacebook } from '@components/Icons/IconFacebook'
import { IconLinkedin } from '@components/Icons/IconLinkedin'
import styles from '../Footer/footer.module.scss'

export const Footer = () => {
  return (
    <footer className={styles.footer} role="contentinfo">
      <Container additionalStyles={styles.wrapper}>
        <div className={styles.text}>
          <h3>WHO YA GONNA CALL?</h3>
          <p>
            Feel free to get in touch if you need a quotation, design
            consultancies, expert workforce for your projects, or if you want to
            hang out for a beer, in any case you are more than welcome.
          </p>
        </div>
        <div className={styles.contacts}>
          <h3>CONTACT ME</h3>
          <a href="mailto:marioveltri.ui@gmail.com?subject=marioveltri.com">
            marioveltri.ui@gmail.com
          </a>
          <div className={styles.icons}>
            <a
              href="https://www.facebook.com/theartofmarioveltri"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconFacebook additionalStyles={styles.icon} />
            </a>
            <a
              href="https://www.linkedin.com/in/marioveltri"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconLinkedin additionalStyles={styles.icon} />
            </a>
          </div>
        </div>
        <div className={styles.copyright}>
          <p className={styles.idr}>
            made with{' '}
            <span aria-label="heart emoji" role="img">
              ❤️
            </span>{' '}
            from <a href="http://www.idrinkritalin.com">idrinkritalin.com</a> -
            Copyright © 2025 All rights reserved
          </p>
        </div>
      </Container>
    </footer>
  )
}
