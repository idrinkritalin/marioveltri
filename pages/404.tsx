import Link from 'next/link'
import Head from 'next/head'
import Image from 'next/image'
import classnames from 'classnames'
import { Container } from '@components/Container/Container'
import styles from '@styles/custom404.module.scss'

const Custom404 = () => {
  return (
    <>
      <Head>
        <title>404 - Page Not Found | Mario Veltri Portfolio</title>
        <meta name="description" content="The page you're looking for doesn't exist. Explore Mario Veltri's portfolio of creative work including UI/UX design, animation, and graphic design." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://marioveltri.com/404" />
      </Head>
      <main id="main" className={styles.custom404}>
      <Container additionalStyles={styles.wrapper}>
        <Image alt="404" src="/lamp.png" width={200} height={200} />
        <div className={styles.content}>
          <h1>404</h1>
          <h2>Looks you are lost!</h2>
          <p>The page you are looking for does not exists</p>
          <Link href="/" className={classnames('linkAsBtn', 'button')}>
            GO TO THE HOMEPAGE
          </Link>
        </div>
      </Container>
      </main>
    </>
  )
}

export default Custom404
