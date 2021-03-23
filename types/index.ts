export enum Categories {
  UIUX = 'uiux',
  ANIMATION = 'animation',
  GRAPHIC = 'graphic',
  ILLUSTRATION = 'illustration',
}

export interface PortfolioItem {
  title: string
  description: {
    content: [content: [value: string]]
  }
  coverImage: {
    fields: {
      file: {
        url: string
      }
    }
  }
  image?: {
    fields: {
      file: {
        url: string
      }
    }
  }
  video?: any
  client: string
  website: string
  category: Array<Categories>
}

export interface PortfolioItems {
  items: Array<PortfolioItem>
}
