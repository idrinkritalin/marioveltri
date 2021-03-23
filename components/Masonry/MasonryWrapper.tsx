import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry'
import { PortfolioItem } from '@components/PortfolioItem/PortfolioItem'
import { PortfolioItems } from '@types'

export const MasonryWrapper = ({ items }: PortfolioItems) => {
  /* const images = [
    'https://picsum.photos/200/300?image=1050',
    'https://picsum.photos/300/300?image=100',
    'https://picsum.photos/100/300?image=200',
    'https://picsum.photos/300/800?image=20',
    'https://picsum.photos/200/300?image=10',
    'https://picsum.photos/100/100?image=500',
    'https://picsum.photos/300/300?image=1000',
    'https://picsum.photos/400/300?image=200',
    'https://picsum.photos/300/100?image=200',
    'https://picsum.photos/500/100?image=100',
  ]

  images.map((image, i) => 
    <img
    key={i}
    alt={image}
    src={image}
    style={{ display: 'block', width: '100%'}}
  /> */

  return (
    <ResponsiveMasonry columnsCountBreakPoints={{ 0: 2, 768: 3 }}>
      <Masonry gutter="0">
        {items.map((item, i) => (
          <PortfolioItem item={item} key={i} />
        ))}
      </Masonry>
    </ResponsiveMasonry>
  )
}
