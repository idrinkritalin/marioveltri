# Mario Veltri Portfolio - Claude Code Knowledge Base

## Project Overview
Next.js 14 portfolio website for Mario Veltri, Creative Director specializing in UI/UX design, graphic design, animation, and digital art. The site uses TypeScript, SCSS, and integrates with Contentful CMS for dynamic portfolio content.

## Key Technologies
- **Framework**: Next.js 14 with TypeScript
- **Styling**: SCSS modules with global styles
- **CMS**: Contentful for portfolio items and categories
- **Animations**: Framer Motion
- **Images**: Next.js Image component with WebP/AVIF optimization
- **Layout**: CSS Grid and Masonry layout (react-masonry-css)

## Architecture & File Structure

### Core Pages
- **pages/_app.tsx**: Global app configuration with SEO metadata, Google Fonts, skip links
- **pages/_document.tsx**: Document structure with font preloading
- **pages/index.tsx**: Homepage with hero, about, skills, portfolio preview
- **pages/portfolio.tsx**: Complete portfolio grid with category filters
- **pages/category/[category].tsx**: Category-filtered portfolio views
- **pages/item/[id].tsx**: Individual portfolio item pages with social sharing
- **pages/404.tsx**: Custom 404 error page

### Components
- **Header**: Navigation with responsive mobile menu, accessibility features
- **Footer**: Contact info and social media links
- **PortfolioItem**: Grid item component for portfolio previews
- **Filters**: Category filtering for portfolio views
- **Container**: Responsive wrapper component
- **Icons**: SVG icon components using IconWrapper for accessibility

### Utils
- **contentful.ts**: CMS API integration and data fetching
- **useWindowSize.ts**: SSR-safe window size detection
- **useUserAgent.ts**: SSR-safe user agent detection  
- **useWindowLocation.ts**: SSR-safe location detection
- **shuffleArray.ts**: SSR-safe array randomization

## Configuration Files

### package.json - Important Settings
```json
{
  "engines": {
    "node": "22.x",
    "npm": "10.x"
  }
}
```

### next.config.js - Image Optimization
```js
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.ctfassets.net',
    },
  ],
  formats: ['image/webp', 'image/avif'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
}
```

## Development Commands
- **Build**: `npm run build` (tests TypeScript, linting, generates optimized build)
- **Dev**: `npm run dev` (development server with hot reload)
- **Lint**: `npm run lint` (ESLint with Next.js rules)

## Recent Fixes & Improvements

### Critical Issues Resolved
1. **Node.js Version**: Updated from 18.x to 22.x for Vercel deployment compatibility
2. **Hydration Errors**: Fixed server/client content mismatches across all utilities and components
3. **Image Optimization**: Implemented Next.js Image component with proper object-fit styling
4. **TypeScript Consistency**: Added proper typing throughout the codebase

### Performance Optimizations
- Modern image formats (WebP/AVIF) with responsive sizing
- Google Fonts moved to _document.tsx with preconnect optimization
- Removed unused dependencies (next-google-fonts)
- Browserslist database updated

### Accessibility Features
- Skip navigation links with proper styling
- ARIA labels and semantic HTML throughout
- Screen reader optimized text
- Keyboard navigation support
- Fixed H1 hierarchy (removed H1 from header)

### SEO Enhancements
- Comprehensive Open Graph and Twitter Card metadata
- Page-specific meta descriptions and keywords
- Canonical URLs for all pages
- Proper robots.txt configuration
- Enhanced structured metadata

## Content Management

### Contentful Integration
- **Portfolio Items**: Dynamic content with title, description, images, videos, client info
- **Categories**: Animation, Graphic Design, Illustration, UI/UX
- **Asset Optimization**: Images served from Contentful CDN with Next.js optimization

### Data Flow
1. `getStaticProps` fetches data from Contentful at build time
2. `getStaticPaths` pre-generates all portfolio item and category pages
3. Data is typed with TypeScript interfaces in `@types`

## Known Patterns & Conventions

### SSR Safety
All client-side hooks use useState + useEffect pattern:
```tsx
const [clientState, setClientState] = useState(defaultValue)
useEffect(() => {
  setClientState(actualClientValue)
}, [dependency])
```

### Image Implementation
```tsx
<Image
  alt="descriptive text"
  src={`https:${imageField.fields.file.url}`}
  width={1200}
  height={800}
  sizes="responsive sizing"
  style={{
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  }}
/>
```

### Link Patterns (Modern Next.js 13+)
```tsx
<Link href="/path">Visible Text</Link>
```

## Potential Next Steps

### Performance Optimization
- [ ] Implement bundle analysis and code splitting
- [ ] Add service worker for caching
- [ ] Optimize critical CSS loading
- [ ] Implement lazy loading for below-fold content

### Feature Enhancements
- [ ] Add search functionality for portfolio items
- [ ] Implement dark mode toggle
- [ ] Add blog/news section
- [ ] Create portfolio item filtering by client or technology
- [ ] Add contact form with validation

### Technical Improvements
- [ ] Add unit/integration tests (Jest + Testing Library)
- [ ] Implement Storybook for component documentation
- [ ] Add progressive web app (PWA) features
- [ ] Set up automated deployment workflows
- [ ] Add error boundary components
- [ ] Implement analytics tracking

### Content & UX
- [ ] Add more portfolio categories if needed
- [ ] Implement portfolio item pagination
- [ ] Add case study detailed views
- [ ] Create testimonials section
- [ ] Add resume/CV download functionality

### SEO & Analytics
- [ ] Implement JSON-LD structured data (skipped previously)
- [ ] Add sitemap.xml generation
- [ ] Set up Google Analytics/Tag Manager
- [ ] Implement schema markup for creative works

## Development Notes
- Always test builds after changes: `npm run build`
- Accessibility testing done with Arc Toolkit
- All images must use Next.js Image component with object-fit styling
- Maintain SSR consistency for all client-side dependent code
- Follow existing TypeScript patterns and component structure