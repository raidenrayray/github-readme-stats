// @ts-check

/**
 * Speed Insights configuration and utilities
 *
 * This module provides Web Vitals tracking for the application.
 * Since this is primarily an API service that serves SVG images,
 * Speed Insights is configured for potential HTML endpoints.
 *
 * For production deployment on Vercel, ensure Speed Insights is
 * enabled in your Vercel dashboard for the project.
 */

/**
 * Initialize Speed Insights tracking
 * This is a placeholder for any backend tracking needs.
 * The actual client-side tracking is handled via the HTML page.
 */
export const initSpeedInsights = () => {
  // Speed Insights is primarily a client-side tool
  // For this API project, tracking is handled in public/index.html
  // via the injectSpeedInsights() function from @vercel/speed-insights

  if (process.env.NODE_ENV === "production") {
    console.log("Speed Insights: Enabled for client-side tracking");
  }
};

/**
 * Web Vitals metrics that Speed Insights tracks:
 * - LCP (Largest Contentful Paint)
 * - FID (First Input Delay)
 * - CLS (Cumulative Layout Shift)
 * - FCP (First Contentful Paint)
 * - TTFB (Time to First Byte)
 * - INP (Interaction to Next Paint)
 */
