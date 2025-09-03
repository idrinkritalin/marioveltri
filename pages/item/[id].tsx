/* eslint-disable jsx-a11y/media-has-caption */
import {
  fetchPortfolioItems,
  fetchPortfolioItem,
  formatDescription,
} from '@utils/contentful'
import { useRouter } from 'next/router'
import { useWindowLocation } from '@utils/useWindowLocation'
import Head from 'next/head'
import Image from 'next/image'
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
  const formattedDescription = formatDescription(description)
  return (
    <>
      <Head>
        <title>{Array.isArray(title) ? title.join(' ') : String(title)} - Mario Veltri Portfolio | Creative Director</title>
        <meta name="description" content={`${formattedDescription} - A creative project by Mario Veltri, Creative Director specializing in UI/UX design, graphic design, and animation.`} />
        <meta name="keywords" content={`${String(title)}, Mario Veltri, creative project, ${client ? client + ', ' : ''}UI/UX design, graphic design, animation, portfolio project`} />
        <link rel="canonical" href={`https://marioveltri.com/item/${router.query.id}`} />
        <meta name="robots" content="index, follow" />
        
        {/* Enhanced Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${String(title)} - Mario Veltri Portfolio`} />
        <meta property="og:description" content={formattedDescription} />
        <meta property="og:image" content={`https:${coverImage.fields.file.url}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${String(title)} - Creative project by Mario Veltri`} />
        <meta property="og:url" content={`https://marioveltri.com/item/${router.query.id}`} />
        <meta property="og:site_name" content="Mario Veltri Portfolio" />
        <meta property="article:author" content="Mario Veltri" />
        {client && <meta property="article:tag" content={client} />}
        
        {/* Enhanced Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${String(title)} - Mario Veltri Portfolio`} />
        <meta name="twitter:description" content={formattedDescription} />
        <meta name="twitter:image" content={`https:${coverImage.fields.file.url}`} />
        <meta name="twitter:image:alt" content={`${String(title)} - Creative project by Mario Veltri`} />
        <meta name="twitter:creator" content="@marioveltri" />
        <meta name="twitter:site" content="@marioveltri" />
      </Head>
      <main id="main">
        <Container additionalStyles={styles.item}>
          <div className={styles.title}>
            <h1>{String(title)}</h1>
            <p>{formattedDescription}</p>
          </div>
          {video ? (
            <video width="100%" autoPlay loop controls>
              <source src={video.fields.file.url} type="video/mp4" />
            </video>
          ) : (
            <Image
              className={styles.image}
              alt={String(title)}
              src={`https:${image.fields.file.url}`}
              width={1200}
              height={800}
              priority
              sizes="100vw"
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
              }}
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
