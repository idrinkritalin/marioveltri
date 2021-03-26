/* eslint-disable jsx-a11y/media-has-caption */
import { fetchPortfolioItems, fetchPortfolioItem } from '@utils/contentful'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { Container } from '@components/Container/Container'
import { GetStaticPaths, GetStaticProps } from 'next'
import { PortfolioItem } from '@types'

const ItemPage = ({ fields }: PortfolioItem) => {
  const router = useRouter()
  const { title, description, coverImage, video } = fields
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta
          name="description"
          content={description.content[0].content.value}
        />
        <meta property="og:title" content={title} />
        <meta
          property="og:description"
          content={description.content[0].content.value}
        />
        <meta property="og:image" content={coverImage.fields.file.url} />
        <meta property="og:url" content={router.pathname} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={router.pathname} />
        <meta property="twitter:title" content={title} />
        <meta
          property="twitter:description"
          content={description.content[0].content.value}
        />
        <meta property="twitter:image" content={coverImage.fields.file.url} />
      </Head>
      <main>
        <Container>
          <h1>{title}</h1>
          <p>{description.content[0].content[0].value}</p>
          {video && (
            <video width="400" autoPlay muted loop>
              <source src={video.fields.file.url} type="video/mp4" />
            </video>
          )}
        </Container>
      </main>
    </>
  )
}

export const getStaticProps: GetStaticProps = async (content) => {
  const res = await fetchPortfolioItem(content.params.id as string)

  return {
    props: {
      fields: res.fields,
    },
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetchPortfolioItems()

  const paths = res.map(({ sys: { id } }) => ({ params: { id } }))

  return {
    paths,
    fallback: false,
  }
}

export default ItemPage
