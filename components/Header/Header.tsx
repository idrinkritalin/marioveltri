import { useState } from 'react'
import { useRouter } from 'next/router'
import classnames from 'classnames'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@components/Container/Container'
import { HeaderMenu } from './HeaderMenu'
import { useWindowSize } from '@utils/useWindowSize'
import styles from '../Header/header.module.scss'

export const Header = () => {
  const router = useRouter()
  const windowWidth = useWindowSize().width
  const [isMenuOpen, setMenuOpen] = useState(false)
  const isHomePage: boolean = router.pathname === '/'
  const navVariants = {
    hidden: { display: 'none', x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  }

  return (
    <header className={styles.header}>
      <Container additionalStyles={styles.wrapper}>
        <div className={styles.logo}>
          <Link href="/">
            <a href="/">
              <p className="screenReader">Mario Veltri</p>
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
        <motion.nav
          className={classnames(
            styles.navigation,
            !isHomePage && styles.mobile
          )}
          initial={windowWidth <= 768 && 'hidden'}
          animate={windowWidth <= 768 && isMenuOpen ? 'visible' : 'hidden'}
          variants={windowWidth <= 768 && navVariants}
          transition={{ duration: 0.6 }}
        >
          <Link href="/">
            <a href="/">
              <p>Home</p>
            </a>
          </Link>
          {isHomePage && (
            <a href="/">
              <p>About</p>
            </a>
          )}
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
          {isHomePage && (
            <>
              <a href="/">
                <p>Skills</p>
              </a>
              <a href="/">
                <p>Contacts</p>
              </a>
            </>
          )}
        </motion.nav>
        <HeaderMenu
          isOpen={isMenuOpen}
          onClick={() => setMenuOpen(!isMenuOpen)}
        />
      </Container>
    </header>
  )
}
