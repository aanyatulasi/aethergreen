# AetherGreen Deployment Guide

## Quick Deploy to Vercel

### Option 1: Using Vercel CLI (Current Session)
The deployment is waiting for authentication. Visit:
https://vercel.com/device and enter code: **PHWC-BSVS**

### Option 2: Deploy via Vercel Dashboard
1. Go to https://vercel.com/new
2. Import this Git repository
3. Vercel will auto-detect Next.js
4. Click "Deploy"
5. Once deployed, go to Project Settings → Domains
6. Add custom domain: `aethergreen.vercel-dns.com`

### Option 3: Fresh CLI Deploy
```bash
cd /root/projects/aethergreen
npx vercel login
npx vercel --prod
```

## Configure Custom Domain

After deployment, to use `aethergreen.vercel-dns.com`:

1. Go to your Vercel project dashboard
2. Navigate to Settings → Domains
3. Add domain: `aethergreen.vercel-dns.com`
4. Vercel will provide DNS records
5. Update your Hostinger DNS with the CNAME record pointing to `cname.vercel-dns.com`

## Local Development

```bash
npm run dev
```

Visit http://localhost:3000

## What's Deployed

✅ Complete Kickstarter landing page with:
- Hero section with compelling CTA
- 5 Wow Features (AI Carbon Oracle, Universal Hardware Harmony, Time-Travel Impact History, Impact Multiplier Network, Zero-Friction Onboarding)
- Product Roadmap (3 phases)
- Stretch Goals ($100K - $1M)
- Call-to-action section
- Professional footer

✅ Responsive design with Tailwind CSS
✅ Modern UI with gradient backgrounds
✅ Lucide React icons
✅ SEO-optimized metadata
