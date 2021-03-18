import { useRouter } from 'next/router'
import classnames from 'classnames'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@components/Container/Container'
import styles from '../Header/header.module.scss'

export const Header = () => {
  const router = useRouter()
  return (
    <header>
      <Container additionalStyles={[styles.wrapper]}>
        <div className={styles.logo}>
          <Link href="/">
            <a href="/">
              <Image
                src="/logo.png"
                alt="Mario Veltri logo"
                priority
                width={180}
                height={51}
              />
            </a>
          </Link>
        </div>
        <div className={styles.navigation}>
          <Link href="/">
            <a href="/">
              <p
                className={classnames(router.pathname === '/' && styles.active)}
              >
                Home
              </p>
            </a>
          </Link>
          <a href="/">
            <p>About</p>
          </a>
          <Link href="/portfolio">
            <a href="/portfolio">
              <p
                className={classnames(
                  router.pathname === '/portfolio' && styles.active
                )}
              >
                Portfolio
              </p>
            </a>
          </Link>
          <a href="/">
            <p>Skills</p>
          </a>
          <a href="/">
            <p>Contacts</p>
          </a>
        </div>
      </Container>
    </header>
  )
}
