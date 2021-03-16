import Head from 'next/head'
import { AppProps } from 'next/app'
import '../styles/globals.scss'

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <header>Header</header>
      <main>
        <Head>
          <title>marioveltri.com</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <Component {...pageProps} />
      </main>
      <footer>Footer</footer>
    </>
  )
}

export default App
