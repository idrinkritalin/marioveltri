import Head from 'next/head'
import { AppProps } from 'next/app'
import { AnimatePresence } from 'framer-motion'
import { Header } from '@components/Header/Header'
import { Footer } from '@components/Footer/Footer'
import { ScrollTop } from '@components/ScrollTop/ScrollTop'
import { GoogleFonts } from 'next-google-fonts'
import '@styles/globals.scss'

const App = ({ Component, pageProps, router }: AppProps) => {
  return (
    <>
      <GoogleFonts href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;600;700&display=swap" />
      <Head>
        <title>Mario Veltri</title>
      </Head>
      <Header />
      <AnimatePresence exitBeforeEnter>
        <Component key={router.route} {...pageProps} />
      </AnimatePresence>
      <ScrollTop />
      <Footer />
    </>
  )
}

export default App
