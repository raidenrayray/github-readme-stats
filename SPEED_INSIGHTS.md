# Vercel Speed Insights Configuration

This project has been configured with [Vercel Speed Insights](https://vercel.com/docs/speed-insights) to track Web Vitals and performance metrics.

## Overview

Since this is primarily an API service that generates SVG images for GitHub READMEs, the Speed Insights integration is configured for potential HTML endpoints rather than the API endpoints themselves.

## What's Installed

- **Package**: `@vercel/speed-insights` (v2.0.0)
- **Location**: Added as a dependency in `package.json`

## Implementation

### 1. HTML Landing Page (`public/index.html`)

A simple HTML landing page has been created that includes Speed Insights tracking. This page:
- Provides information about the API service
- Lists available endpoints
- Includes the Speed Insights script using ESM import from CDN

```javascript
import { injectSpeedInsights } from 'https://esm.sh/@vercel/speed-insights';
injectSpeedInsights();
```

### 2. Express.js Server (`express.js`)

The local development server has been updated to:
- Serve static files from the `public` directory
- Allow access to the HTML landing page when running locally

### 3. Speed Insights Module (`src/speed-insights.js`)

A utility module has been created for reference and future extensibility.

## How to Use

### Local Development

1. Start the server:
   ```bash
   node express.js
   ```

2. Visit `http://localhost:9000/` to see the landing page with Speed Insights

3. The API endpoints continue to work at:
   - `http://localhost:9000/api`
   - `http://localhost:9000/api/pin`
   - `http://localhost:9000/api/top-langs`
   - etc.

### Production on Vercel

1. **Enable Speed Insights in Vercel Dashboard**:
   - Go to your project settings on Vercel
   - Navigate to the "Speed Insights" tab
   - Click "Enable" to activate Speed Insights

2. **Deploy**:
   - Push your changes to the repository
   - Vercel will automatically deploy with Speed Insights enabled

3. **View Metrics**:
   - After deployment and user visits, access metrics in the Vercel dashboard under "Speed Insights"

## Web Vitals Tracked

Speed Insights automatically tracks the following metrics:

- **LCP** (Largest Contentful Paint): Loading performance
- **FID** (First Input Delay): Interactivity
- **CLS** (Cumulative Layout Shift): Visual stability
- **FCP** (First Contentful Paint): Initial render
- **TTFB** (Time to First Byte): Server response time
- **INP** (Interaction to Next Paint): Responsiveness

## Notes

- The current `vercel.json` configuration redirects the root path (`/`) to the GitHub repository
- If you want to serve the HTML landing page in production, you would need to modify the redirect in `vercel.json`
- Speed Insights is most useful for HTML pages with user interactions, not for API endpoints that serve SVG images
- The API endpoints (`/api/*`) are serverless functions and don't directly benefit from client-side Speed Insights tracking

## Further Configuration

For advanced configuration options, refer to the [Vercel Speed Insights documentation](https://vercel.com/docs/speed-insights).
