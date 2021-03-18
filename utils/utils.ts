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

export const fetchFilteredEntries = async (filter) => {
  try {
    const entries = await client.getEntries()
    if (!entries.items) {
      console.error(`Error fetching entries`)
      return null
    }
    entries.items.filter((item) => {
      return item.fields.category === filter
    })
  } catch (err) {
    console.error('Error fetching from Contentful', err)
    return null
  }
}
