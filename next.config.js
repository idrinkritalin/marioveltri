const withPlugins = require('next-compose-plugins')
const withSourceMaps = require('@zeit/next-source-maps')
const withImages = require('next-images')

const nextConfiguration = {
  env: {
    CONTENTFUL_SPACE_ID: process.env.CONTENTFUL_SPACE_ID,
    CONTENTFUL_API_KEY: process.env.CONTENTFUL_API_KEY,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://mario-veltri-entertainment.lovable.app/:path*',
        permanent: true,
      },
    ]
  },
  pageExtensions: ['ts', 'tsx'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

module.exports = withPlugins([withSourceMaps, withImages], nextConfiguration)
