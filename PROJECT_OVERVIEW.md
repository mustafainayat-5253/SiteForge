# SiteForge - SaaS Website Builder Platform

## Overview
SiteForge is a comprehensive frontend design for a full-stack SaaS web application that enables users to create and deploy websites quickly using pre-defined themes without writing code.

## Features Implemented

### 1. User Authentication
- **Login Page** (`/login`) - Email/password login with social auth options
- **Signup Page** (`/signup`) - Registration with trial benefits display
- OAuth integration UI (Google, GitHub)

### 2. User Dashboard
- **Dashboard** (`/dashboard`) - Central hub for managing websites
- Website cards with status indicators (Published, Draft, Offline)
- Trial status banner with countdown
- Quick stats (Total Sites, Published, Drafts, Visitors)
- Quick actions (Edit, View, Settings)

### 3. Theme Marketplace
- **Marketplace** (`/marketplace`) - Browse 50+ professional themes
- Advanced filtering by Category, Industry, and Style
- Search functionality
- Theme preview modal with full details
- Featured themes section
- Theme cards with thumbnail previews

### 4. Visual Website Editor
- **Editor** (`/editor/:siteId`) - Full-featured visual editor
- **Content Tab**: Edit text, headings, buttons per section
- **Style Tab**: Customize colors (primary/secondary) and fonts
- **Images Tab**: Upload hero images, logos, section images
- **Live Preview**: Real-time preview with desktop/tablet/mobile views
- **AI Content Assistant**: Modal for AI-powered content generation
- Page selector (Home, About, Services, Contact)
- Page structure sidebar showing sections

### 5. Deployment Configuration
- **Deployment Page** (`/deployment/:siteId`) - Three deployment methods:
  - **Platform Hosting**: Subdomain on siteforge.com with SSL/CDN
  - **FTP/SFTP**: Deploy to user's own server
  - **Custom Domain**: Connect existing domain with DNS instructions
- Deployment history with status tracking
- Configuration forms for each deployment type

### 6. Billing & Subscription
- **Billing Page** (`/billing`) - Complete subscription management
- Current plan overview with usage stats
- Three pricing tiers (Starter $9, Professional $29, Enterprise $99)
- Payment method management
- Billing history table
- Usage tracking (Storage, Bandwidth, Visitors)
- Trial expiration warnings

### 7. Landing Page
- **Home** (`/`) - Marketing landing page
- Hero section with CTA
- Features showcase
- Pricing comparison
- Footer with navigation

## Technical Implementation

### Architecture
- **Framework**: React 18.3.1 with TypeScript
- **Routing**: React Router v7 (Data mode pattern)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **State Management**: React useState hooks

### File Structure
```
/src/app/
├── App.tsx                 # Router provider
├── routes.tsx             # Route configuration
├── types.ts              # TypeScript interfaces
├── data/
│   └── mockData.ts       # Mock themes and websites
└── pages/
    ├── LandingPage.tsx   # Marketing homepage
    ├── LoginPage.tsx     # Authentication
    ├── SignupPage.tsx    # Registration
    ├── DashboardPage.tsx # User dashboard
    ├── MarketplacePage.tsx # Theme browser
    ├── EditorPage.tsx    # Visual editor
    ├── DeploymentPage.tsx # Deployment config
    ├── BillingPage.tsx   # Subscription management
    └── NotFound.tsx      # 404 page
```

### Data Models

**Theme Interface**:
- id, name, description
- category, industry, style
- thumbnail, pages[]
- featured flag

**Website Interface**:
- id, name, subdomain
- themeId, themeName
- status (draft/published/offline)
- createdAt, lastEdited
- thumbnail, customDomain

## Key Features by Page

### Editor Page Highlights
- Dark theme interface (professional editor look)
- Three-panel layout: Controls | Preview | Structure
- Real-time preview updates
- Responsive view toggles
- AI assistant integration point
- Content/Style/Images tabs

### Marketplace Features
- Category filters (Business, Restaurant, Fitness, etc.)
- Style filters (Modern, Elegant, Bold, etc.)
- Search across names and descriptions
- Preview modal with theme details
- Featured themes highlighting

### Deployment Options
1. **Platform Hosting**: Subdomain configuration with free SSL/CDN
2. **FTP Deploy**: Full FTP credentials form with test connection
3. **Custom Domain**: DNS configuration guide with copy buttons

### Billing System
- Trial countdown with upgrade prompts
- Three-tier pricing (Starter/Professional/Enterprise)
- Usage meters for storage and bandwidth
- Payment method placeholder
- Invoice history table

## Mock Data
- 10 professional themes across multiple industries
- 3 sample websites (published, draft, with custom domain)
- Realistic business names and descriptions
- Unsplash images for theme thumbnails

## UI/UX Design Decisions

### Color Scheme
- Primary: Blue (#3B82F6) - Trust and professionalism
- Secondary: Purple (#8B5CF6) - Creativity
- Success: Green - Published status
- Warning: Orange - Draft/trial warnings
- Danger: Red - Offline/errors

### Typography
- Clean, modern sans-serif
- Clear hierarchy with font weights
- Readable body text sizes

### Layout Patterns
- Sticky headers for easy navigation
- Card-based design for browsing
- Modal overlays for previews
- Responsive grid layouts
- Dark editor interface (industry standard)

## Monetization Flow
1. User signs up → 30-day free trial
2. Trial banner shows days remaining
3. Multiple upgrade CTAs throughout app
4. After trial: websites go offline without payment
5. Three pricing tiers for different needs
6. Stripe integration points (UI only)

## Deployment Workflow
1. User creates site from theme
2. Customizes content in editor
3. Configures deployment method
4. Publishes with one click
5. Site goes live on chosen platform

## Next Steps for Backend Implementation

### Required Backend Services
1. **Authentication**: User registration, JWT tokens, OAuth
2. **Database**: PostgreSQL with Users, Sites, Themes, Subscriptions tables
3. **File Storage**: S3/CloudFlare for user uploads
4. **Build System**: Static site generator from theme + content
5. **Deployment**: Docker containers, CDN integration
6. **Payment**: Stripe webhooks, subscription management
7. **Email**: Verification, trial reminders, invoices
8. **AI Integration**: OpenAI API for content generation

### API Endpoints Needed
- POST /auth/signup, /auth/login
- GET /themes, /themes/:id
- GET /sites, POST /sites, PUT /sites/:id
- POST /sites/:id/deploy
- GET /billing, POST /billing/subscribe
- POST /ai/generate-content

### Infrastructure
- Docker for containerization
- CI/CD pipeline (GitHub Actions)
- CDN (CloudFlare)
- SSL certificates (Let's Encrypt)
- Database backups
- Monitoring and logging

## Security Considerations
- Input validation on all forms
- HTTPS everywhere
- CSRF protection
- Rate limiting on API
- Secure credential storage
- PCI compliance for payments
- GDPR compliance for user data

## Scalability
- Horizontal scaling for web servers
- Database read replicas
- CDN for static assets
- Queue system for deployments
- Caching layer (Redis)

## Success Metrics
- User signups
- Trial-to-paid conversion rate
- Monthly recurring revenue (MRR)
- Churn rate
- Average sites per user
- Deployment success rate

---

**Note**: This is a frontend prototype. All interactions are simulated with mock data. Backend implementation would be required for production use.
