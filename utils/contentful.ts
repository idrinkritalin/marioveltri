import { Categories } from '@types'

const space = process.env.CONTENTFUL_SPACE_ID
const accessToken = process.env.CONTENTFUL_API_KEY

const client = require('contentful').createClient({
  space,
  accessToken,
})

export const fetchPortfolioItems = async () => {
  try {
    const res = await client.getEntries()
    if (!res.items) {
      console.error(`Error fetching items`)
      return null
    }
    return res.items
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}

export const fetchPortfolioItem = async (id: string) => {
  try {
    const res = await client.getEntry(id)
    if (!res) {
      console.error(`Error fetching item`)
      return null
    }
    return res
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}

/* export const fetchPortfolioCategories = async () => {
  try {
    const res = await client.getEntries({
      content_type: 'title',
      select: 'fields.category'
    })
    if (!res.items) {
      console.error(`Error fetching items`)
      return null
    }
    return res.items
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
} */

export const fetchPortfolioCategory = async (category: Categories) => {
  try {
    const res = await client.getEntries({
      content_type: 'title',
      'fields.category[in]': category,
    })
    if (!res.items) {
      console.error(`Error fetching this category`)
      return null
    }
    return res.items
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}
