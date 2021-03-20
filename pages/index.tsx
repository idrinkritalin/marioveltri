import { motion } from 'framer-motion'

const Home = () => {
  return (
    <motion.section exit={{ opacity: 0 }}>
      <h1>h1</h1>
      <h2>h2</h2>
      <h3>h3</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc dignissim
        malesuada faucibus. Nunc eu consequat felis, a fermentum lacus. Donec
        congue massa ut ligula bibendum ornare. Nulla lacus ipsum, rutrum vitae
        porttitor non, pretium sed lorem. Proin diam purus, vehicula vitae
        posuere id, consequat sed nisi. Suspendisse euismod sapien in elementum
        ornare. Maecenas vitae feugiat tortor. Sed sodales metus sed mattis
        aliquam. Orci varius natoque penatibus et magnis dis parturient montes,
        nascetur ridiculus mus.
      </p>
    </motion.section>
  )
}

export default Home
