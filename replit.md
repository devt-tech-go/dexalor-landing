# DEXALOR LTD - Corporate Website

## Overview
Professional corporate website for DEXALOR LTD, a software engineering and digital infrastructure company registered in Northern Ireland (Belfast).

## Architecture
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Express.js (Node.js)
- **Routing**: wouter (client-side)
- **Forms**: react-hook-form + zod validation
- **Data Fetching**: @tanstack/react-query

## Pages
- **Home** (`/`) - Hero section, about us, services preview, CTA
- **Services** (`/services`) - Four service areas with detailed capabilities
- **Legal & Compliance** (`/legal`) - Company registration, office address, compliance info
- **Contact** (`/contact`) - Contact form, email, office address, embedded Google Map

## Design System
- **Color Palette**: Deep Charcoal (foreground), Pure White (background), Accent Blue (#0052cc / HSL 216 100% 40%)
- **Typography**: Inter (sans-serif)
- **Style**: Minimalist, corporate, high negative space, sharp borders

## Key Files
- `client/src/App.tsx` - Main app with routing
- `client/src/components/navbar.tsx` - Top navigation bar
- `client/src/components/footer.tsx` - Site footer
- `client/src/pages/home.tsx` - Home/landing page
- `client/src/pages/services.tsx` - Services page
- `client/src/pages/legal.tsx` - Legal & compliance page
- `client/src/pages/contact.tsx` - Contact page with form
- `server/routes.ts` - API endpoint for contact form (POST /api/contact)
- `shared/schema.ts` - Data models (users, contactMessages)

## Company Details
- Company Name: DEXALOR LTD
- Company Number: NI731991
- Registered Office: Office 1276, 92 Castle Street, Belfast, Northern Ireland, BT1 1HE
