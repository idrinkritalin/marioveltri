import Analytics from 'analytics'
import googleAnalytics from '@analytics/google-analytics'

export const analytics = Analytics({
  app: 'marioveltri',
  plugins: [
    googleAnalytics({
      trackingId: 'UA-193202804-1',
    }),
  ],
})
