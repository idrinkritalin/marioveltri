const space = process.env.CONTENTFUL_SPACE_ID
const accessToken = process.env.CONTENTFUL_API_KEY

const client = require('contentful').createClient({
  space,
  accessToken,
})

export const fetchEntries = async () => {
  try {
    const entries = await client.getEntries()
    if (!entries.items) {
      console.error(`Error fetching entries`)
      return null
    }
    return entries.items
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}

export const fetchResume = async () => {
  try {
    const entries = await client.getEntries()
    if (!entries) {
      console.error(`Error fetching resume`)
      return null
    }
    return entries
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}

