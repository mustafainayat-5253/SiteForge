# Quick Start Guide

## Navigation Map

### Public Pages
- **`/`** - Landing page (marketing homepage)
- **`/login`** - User login
- **`/signup`** - User registration

### Authenticated Pages
- **`/dashboard`** - User dashboard (view all websites)
- **`/marketplace`** - Browse themes
- **`/editor/:siteId`** - Visual website editor
- **`/deployment/:siteId`** - Deployment configuration
- **`/billing`** - Subscription & billing management

### Error Pages
- **`/*`** - 404 Not Found

---

## Quick Tour

### 1. Start at Landing Page (`/`)
- See marketing content
- View features and pricing
- Click "Start Free Trial" → Goes to `/signup`

### 2. Sign Up (`/signup`)
- Fill registration form (demo only)
- Click "Create account" → Goes to `/dashboard`

### 3. Dashboard (`/dashboard`)
- See 3 mock websites
- View trial status banner
- Click "Create New Site" → Goes to `/marketplace`
- Click "Edit" on any site → Goes to `/editor/site-1`

### 4. Theme Marketplace (`/marketplace`)
- Browse 10+ themes
- Use search and filters
- Click "Preview" to see theme details
- Click "Use This Theme" → Would go to editor

### 5. Visual Editor (`/editor/site-1`)
- **Left Panel**: Edit content, styles, images
- **Center**: Live preview (toggle desktop/tablet/mobile)
- **Right Panel**: Page structure
- Try the AI Assistant button
- Click "Publish" → Goes to `/deployment/site-1`

### 6. Deployment (`/deployment/site-1`)
- Choose deployment method:
  - Platform Hosting (subdomain)
  - FTP/SFTP (own hosting)
  - Custom Domain
- Configure settings
- View deployment history

### 7. Billing (`/billing`)
- See current plan (Free Trial)
- View usage statistics
- Compare pricing tiers
- Check billing history

---

## Key Features to Explore

### 🎨 Visual Editor
- Switch between Content/Style/Images tabs
- Change text in real-time
- Pick custom colors
- Toggle mobile/desktop preview
- Open AI Assistant modal

### 🔍 Theme Marketplace
- Try the search bar
- Filter by category (Business, Restaurant, etc.)
- Filter by style (Modern, Elegant, etc.)
- Click "Preview" for full theme details
- Notice featured vs regular themes

### 📊 Dashboard
- See different status badges (Published, Draft, Offline)
- Hover over website cards for quick actions
- Check the trial countdown banner
- View usage statistics

### 💳 Billing
- Compare all three pricing plans
- See usage progress bars
- Check quick stats in sidebar
- View trial expiration warning

---

## Mock Data Reference

### Sample Websites
1. **My Business Site** - Published, Corporate Pro theme
2. **Restaurant Demo** - Draft, Elegant Dine theme
3. **Portfolio Showcase** - Published with custom domain

### Theme Categories
- Business
- Restaurant
- Fitness
- Real Estate
- E-commerce
- Portfolio
- Healthcare
- Technology

### Featured Themes
- Corporate Pro
- Elegant Dine
- EstateView
- TechStart

---

## Component Examples

### Using Reusable Components
```tsx
import { Button, Card, Badge } from './components';

// Button variants
<Button variant="primary">Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Card structure
<Card>
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>

// Badge variants
<Badge variant="success">Published</Badge>
<Badge variant="warning">Draft</Badge>
<Badge variant="danger">Offline</Badge>
```

---

## Color Palette

```css
/* Primary Colors */
Blue: #3B82F6
Purple: #8B5CF6

/* Status Colors */
Green: #10B981 (Success)
Orange: #F59E0B (Warning)
Red: #EF4444 (Danger)

/* Grays */
Gray-50: #F9FAFB
Gray-100: #F3F4F6
Gray-200: #E5E7EB
Gray-300: #D1D5DB
Gray-600: #4B5563
Gray-700: #374151
Gray-800: #1F2937
Gray-900: #111827
```

---

## Page Templates

### Basic Page Structure
```tsx
export function MyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        {/* Navigation */}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### Modal Template
```tsx
{showModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl max-w-2xl w-full p-6">
      {/* Modal content */}
    </div>
  </div>
)}
```

---

## State Management Examples

### Content Editing
```tsx
const [content, setContent] = useState({
  heroTitle: 'Default Title',
  heroSubtitle: 'Default Subtitle',
});

// Update single field
setContent({ ...content, heroTitle: 'New Title' });
```

### View Mode Toggle
```tsx
const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

// Switch view
setViewMode('mobile');
```

---

## Responsive Breakpoints

```css
/* Mobile First */
default: mobile (< 640px)
sm: 640px   (tablet portrait)
md: 768px   (tablet landscape)
lg: 1024px  (desktop)
xl: 1280px  (large desktop)
```

---

## Tips for Development

1. **All links work** - Click around to explore all pages
2. **Forms are interactive** - Type in inputs to see changes
3. **Preview is reactive** - Editor updates preview in real-time
4. **Filters work** - Try marketplace search and filters
5. **Modals open** - Click preview buttons, AI assistant, etc.

---

## Next Steps for Production

### Backend Integration
1. Replace mock data with API calls
2. Implement real authentication
3. Connect to PostgreSQL database
4. Set up file storage (S3/CloudFlare)
5. Integrate Stripe for payments
6. Build deployment pipeline
7. Add AI integration (OpenAI)

### Deployment
1. Set up environment variables
2. Configure CI/CD pipeline
3. Deploy to hosting (Vercel/AWS/etc.)
4. Set up CDN
5. Configure domain and SSL

### Monitoring
1. Add analytics (Google Analytics/Mixpanel)
2. Set up error tracking (Sentry)
3. Implement logging
4. Add performance monitoring

---

## File Structure Reference

```
/src/app/
├── App.tsx                    # Router provider
├── routes.tsx                 # Route configuration
├── types.ts                   # TypeScript interfaces
│
├── components/
│   ├── Badge.tsx             # Badge component
│   ├── Button.tsx            # Button component
│   ├── Card.tsx              # Card components
│   └── index.ts              # Component exports
│
├── data/
│   └── mockData.ts           # Mock themes & websites
│
└── pages/
    ├── LandingPage.tsx       # Marketing homepage
    ├── LoginPage.tsx         # User login
    ├── SignupPage.tsx        # User registration
    ├── DashboardPage.tsx     # User dashboard
    ├── MarketplacePage.tsx   # Theme browser
    ├── EditorPage.tsx        # Visual editor
    ├── DeploymentPage.tsx    # Deployment config
    ├── BillingPage.tsx       # Billing & subscription
    └── NotFound.tsx          # 404 page
```

---

## Support

For questions about implementation or extending this prototype, refer to:
- `PROJECT_OVERVIEW.md` - System architecture and backend plans
- `FEATURES.md` - Detailed feature documentation
- Individual page files - Inline comments and clear code structure

---

**Happy coding! 🚀**
