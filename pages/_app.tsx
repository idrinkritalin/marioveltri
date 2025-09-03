import Head from 'next/head'
import { AppProps } from 'next/app'
import { Header } from '@components/Header/Header'
import { Footer } from '@components/Footer/Footer'
import { ScrollTop } from '@components/ScrollTop/ScrollTop'
import '@styles/globals.scss'

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>Mario Veltri - Creative Director</title>
        <meta
          name="description"
          content="Mario Veltri is a versatile Creative Director with over 20 years of experience in Graphic Design, Animation, CGI, VFX, UI/UX Design, and Game Development. Based in Munich, Germany."
        />
        <meta
          name="keywords"
          content="Mario Veltri, Creative Director, UI/UX Designer, Graphic Designer, Art Director, Animation, CGI, VFX, Game Development, Munich, Germany, Photoshop, Illustrator, Maya, After Effects, Unity, Figma, Unreal Engine, Brand Design"
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="author" content="Mario Veltri" />
        <link rel="canonical" href="https://marioveltri.com" />
        
        {/* Enhanced Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mario Veltri - Creative Director & UI/UX Designer" />
        <meta property="og:description" content="Versatile Creative Director with 20+ years experience in Graphic Design, Animation, CGI, VFX, and UI/UX. Based in Munich, Germany." />
        <meta property="og:url" content="https://marioveltri.com" />
        <meta property="og:site_name" content="Mario Veltri Portfolio" />
        <meta property="og:image" content="https://marioveltri.com/mario_veltri.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Mario Veltri - Creative Director Portfolio" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mario Veltri - Creative Director & UI/UX Designer" />
        <meta name="twitter:description" content="Versatile Creative Director with 20+ years experience in Graphic Design, Animation, CGI, VFX, and UI/UX." />
        <meta name="twitter:image" content="https://marioveltri.com/mario_veltri.jpg" />
        <meta name="twitter:image:alt" content="Mario Veltri - Creative Director Portfolio" />
        <meta name="twitter:creator" content="@marioveltri" />
        <meta name="twitter:site" content="@marioveltri" />
      </Head>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <Component {...pageProps} />
      <ScrollTop />
      <Footer />
    </>
  )
}

export default App
