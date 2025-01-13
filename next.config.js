const withPlugins = require('next-compose-plugins')
const withSourceMaps = require('@zeit/next-source-maps')
const withImages = require('next-images')

const nextConfiguration = {
env: {
    CONTENTFUL_SPACE_ID: process.env.CONTENTFUL_SPACE_ID,
    CONTENTFUL_API_KEY: process.env.CONTENTFUL_API_KEY,
},
pageExtensions: ['ts', 'tsx'],
webpack: (config) => {
    config.resolve.fallback = {
    ...config.resolve.fallback,
    fs: false,
    };
    return config;
},
}

module.exports = withPlugins([withSourceMaps, withImages], nextConfiguration)
