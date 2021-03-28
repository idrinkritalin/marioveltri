import Head from 'next/head'
import { AppProps } from 'next/app'
import { Header } from '@components/Header/Header'
import { Footer } from '@components/Footer/Footer'
import { ScrollTop } from '@components/ScrollTop/ScrollTop'
import { GoogleFonts } from 'next-google-fonts'
import ReactGA from 'react-ga'
import '@styles/globals.scss'

const App = ({ Component, pageProps }: AppProps) => {
  ReactGA.initialize('G-PHN3FWDBT')
  return (
    <>
      <GoogleFonts href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@800&display=swap" />
      <GoogleFonts href="https://fonts.googleapis.com/css2?family=Bitter&display=swap" />
      <Head>
        <title>Mario Veltri - Expert UI Artist</title>
        <meta name="description" content="TODO" />
        <meta name="keywords" content="TODO" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="30 days" />
        <meta name="author" content="idrinkritalin" />
      </Head>
      <Header />
      <Component {...pageProps} />
      <ScrollTop />
      <Footer />
    </>
  )
}

export default App
