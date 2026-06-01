/**
 * Analytics Tracking Placeholder
 * 
 * To enable analytics, configure one of the following:
 * 
 * 1. Google Analytics 4 (GA4):
 *    - Replace GA_MEASUREMENT_ID below with your GA4 ID (G-XXXXXXXXXX)
 *    - Uncomment the Helmet script block
 * 
 * 2. Plausible Analytics (privacy-friendly alternative):
 *    - Add <script defer data-domain="aidock.ai" src="https://plausible.io/js/script.js"></script>
 * 
 * 3. Umami (self-hosted option):
 *    - Add <script defer src="https://your-umami-instance.com/script.js" data-website-id="YOUR_ID"></script>
 * 
 * 4. Fathom Analytics:
 *    - Add <script src="https://cdn.usefathom.com/script.js" data-site="YOUR_ID" defer></script>
 */

const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX' // Replace with your GA4 Measurement ID

export function Analytics() {
  // By default, returns null (analytics disabled)
  // Uncomment and configure GA_MEASUREMENT_ID above to enable
  return null
}

/**
 * Track custom events
 * Usage: trackEvent('tool_click', { tool_name: 'ChatGPT', category: 'AI Writing' })
 */
export function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, params)
  }
}

/**
 * Track page views for SPA navigation
 */
export function trackPageView(path: string) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_MEASUREMENT_ID, {
      page_path: path
    })
  }
}
