import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import classnames from 'classnames'
import { motion } from 'framer-motion'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import Link from 'next/link'
import { IconLogo } from '@components/Icons/IconLogo'
import { Container } from '@components/Container/Container'
import { HeaderMenu } from './HeaderMenu'
import { useWindowSize } from '@utils/useWindowSize'
import styles from '../Header/header.module.scss'

export const Header = () => {
  const router = useRouter()
  const windowWidth = useWindowSize().width
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [isHomePage, setIsHomePage] = useState(true) // Default to true for SSR consistency
  const [isPortfolioPage, setIsPortfolioPage] = useState(false) // Default to false for SSR consistency
  
  useEffect(() => {
    setIsHomePage(router.pathname === '/')
    setIsPortfolioPage(router.pathname === '/portfolio')
  }, [router.pathname])
  
  const navVariants = {
    hidden: { display: 'none', opacity: 0 },
    visible: { height: 'auto', opacity: 1 },
  }

  return (
    <header id="header" className={styles.header} role="banner">
      <Container additionalStyles={styles.wrapper}>
        <div className={styles.logo}>
          <Link href="/">
            <span className="screenReader">Mario Veltri - Home</span>
            <IconLogo />
          </Link>
        </div>
        <motion.nav
          className={classnames(
            styles.navigation,
            !isHomePage && styles.mobile
          )}
          id="main-navigation"
          role="navigation"
          aria-label="Main navigation"
          initial={windowWidth <= 768 && !isMenuOpen && 'hidden'}
          animate={windowWidth <= 768 && isMenuOpen ? 'visible' : 'hidden'}
          variants={windowWidth <= 768 && navVariants}
          transition={{ duration: 1 }}
        >
          <Link href="/">Home</Link>
          {isHomePage && <AnchorLink href="#about">About</AnchorLink>}
          <Link 
            href="/portfolio"
            className={classnames(
              isPortfolioPage && styles.active
            )}
          >
            Portfolio
          </Link>
          {isHomePage && (
            <>
              <AnchorLink href="#skills">Skills</AnchorLink>
              <AnchorLink href="#contacts">Contacts</AnchorLink>
            </>
          )}
        </motion.nav>
        <button
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!isMenuOpen)}
        >
          <HeaderMenu isOpen={isMenuOpen} />
        </button>
      </Container>
    </header>
  )
}
