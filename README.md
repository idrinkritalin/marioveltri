# 404 Error Page

This component renders a custom 404 error page when a requested page is not found.

## Inputs
- None

## Outputs
- Renders a 404 error page with:
  - "404" text
  - Image of a lamp
  - "Page not found" message
  - Link to return to homepage

The page uses custom styles defined in `custom404.module.scss`. It uses the `Container` component to wrap the content and provides a consistent layout.

The page has a simple design with centered content and a prominent 404 message. The link to return home uses the Next.js `Link` component for client-side navigation.