import Head from 'next/head'
import { Header } from '@components/Header/Header'
import { AppProps } from 'next/app'
import '@styles/globals.scss'

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>Mario Veltri</title>
      </Head>
      <Header />
      <main>
        <Component {...pageProps} />
      </main>
      <footer>Footer</footer>
    </>
  )
}

export default App
