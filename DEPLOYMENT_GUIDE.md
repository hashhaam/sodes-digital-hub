# Deployment Guide

## Current Setup

This project uses **TanStack Start** with **Cloudflare Workers** adapter.

## Recommended: Deploy to Cloudflare Pages

### Steps:

1. Push your code to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Navigate to **Workers & Pages** → **Create Application** → **Pages**
4. Connect your GitHub repository
5. Use these build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`
6. Click **Save and Deploy**

### Environment Variables (if needed):

Add any required environment variables in Cloudflare Pages settings.

---

## Alternative: Deploy to Vercel (Requires Changes)

To deploy on Vercel, you need to:

1. Install Vercel adapter for TanStack Start:

   ```bash
   npm install @tanstack/start-vercel
   ```

2. Update `vite.config.ts` to use Vercel adapter

3. Remove Cloudflare-specific configurations

**Note**: Cloudflare Pages is recommended since the project is already configured for it.

---

## Local Development

```bash
npm run dev
```

## Build Locally

```bash
npm run build
```

## Preview Build

```bash
npm run preview
```
