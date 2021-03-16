const withPlugins = require('next-compose-plugins')
const withSourceMaps = require('@zeit/next-source-maps')
const withImages = require('next-images')

const nextConfiguration = {
  env: {
    EXAMPLE: process.env.EXAMPLE,
  },
  pageExtensions: ['ts', 'tsx'],
}

module.exports = withPlugins([withSourceMaps, withImages], nextConfiguration)
