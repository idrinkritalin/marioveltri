/* eslint-disable jsx-a11y/media-has-caption */
import { fetchPortfolioItems, fetchPortfolioItem } from '@utils/contentful'
import { useRouter } from 'next/router'
import { useWindowLocation } from '@utils/useWindowLocation'
import Head from 'next/head'
import { Container } from '@components/Container/Container'
import {
  EmailShareButton,
  EmailIcon,
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  PinterestShareButton,
  PinterestIcon,
  TwitterShareButton,
  TwitterIcon,
  WhatsappShareButton,
  WhatsappIcon,
} from 'react-share'
import { GetStaticPaths, GetStaticProps } from 'next'
import { PortfolioItem } from '@types'
import styles from '@styles/item.module.scss'

const ItemPage = ({ fields }: PortfolioItem) => {
  const router = useRouter()
  const location = useWindowLocation().location
  const {
    title,
    description,
    coverImage,
    image,
    video,
    client,
    website,
  } = fields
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
        <Container additionalStyles={styles.item}>
          <div className={styles.title}>
            <h1>{title}</h1>
            <p>{description.content[0].content[0].value}</p>
          </div>
          {video ? (
            <video width="100%" autoPlay loop controls>
              <source src={video.fields.file.url} type="video/mp4" />
            </video>
          ) : (
            <img
              className={styles.image}
              alt={title}
              src={image.fields.file.url}
            />
          )}
          <div className={styles.text}>
            {client && (
              <>
                <h3>Client:</h3>
                <p>{client}</p>
              </>
            )}
            {website && (
              <>
                <h3>Website:</h3>
                <a rel="noreferrer" target="_blank" href={website}>
                  <p>{website}</p>
                </a>
              </>
            )}
            <h3 className={styles.share}>Share me on:</h3>
            <EmailShareButton url={location}>
              <EmailIcon className={styles.icon} size={32} round={true} />
            </EmailShareButton>
            <FacebookShareButton url={location}>
              <FacebookIcon className={styles.icon} size={32} round={true} />
            </FacebookShareButton>
            <LinkedinShareButton url={location}>
              <LinkedinIcon className={styles.icon} size={32} round={true} />
            </LinkedinShareButton>
            <PinterestShareButton
              media={coverImage.fields.file.url}
              url={location}
            >
              <PinterestIcon className={styles.icon} size={32} round={true} />
            </PinterestShareButton>
            <TwitterShareButton url={location}>
              <TwitterIcon className={styles.icon} size={32} round={true} />
            </TwitterShareButton>
            <WhatsappShareButton url={location}>
              <WhatsappIcon size={32} round={true} />
            </WhatsappShareButton>
          </div>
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
