import Head from 'next/head'
import { AppProps } from 'next/app'
import { Header } from '@components/Header/Header'
import { Footer } from '@components/Footer/Footer'
import { ScrollTop } from '@components/ScrollTop/ScrollTop'
import { GoogleFonts } from 'next-google-fonts'
import '@styles/globals.scss'

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <GoogleFonts href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@800&display=swap" />
      <GoogleFonts href="https://fonts.googleapis.com/css2?family=Bitter&display=swap" />
      <Head>
        <title>Mario Veltri - Senior Designer</title>
      </Head>
      <Header />
      <Component {...pageProps} />
      <ScrollTop />
      <Footer />
    </>
  )
}

export default App
