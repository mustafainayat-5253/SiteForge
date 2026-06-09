# SiteForge - Feature Showcase

## 🎨 Complete Frontend Design

This is a fully-featured frontend prototype for a production-grade SaaS website builder platform.

---

## 📱 Pages & Features

### 1. **Landing Page** (`/`)
**Marketing homepage to convert visitors**
- Hero section with gradient background
- Feature highlights (6 key features)
- Pricing comparison table
- Call-to-action sections
- Professional footer

**Key Elements:**
- Responsive design
- Scroll-to-section navigation
- Multiple CTAs throughout
- Trust indicators

---

### 2. **Authentication**

#### Login Page (`/login`)
- Email/password form
- "Remember me" checkbox
- Forgot password link
- Social OAuth buttons (Google, GitHub)
- Link to signup

#### Signup Page (`/signup`)
- Two-column layout
- Registration form (name, email, password)
- Benefits sidebar (trial features)
- Social OAuth options
- Terms acceptance checkbox

---

### 3. **Dashboard** (`/dashboard`)
**Central hub for managing websites**

**Features:**
- Trial status banner with countdown
- Website statistics cards:
  - Total sites
  - Published count
  - Draft count
  - Monthly visitors
- Website grid with:
  - Thumbnail previews
  - Status badges
  - Quick actions (Edit, View)
  - Last edited timestamps
  - Domain display
- "Create New" card
- Sticky navigation header

**Interactions:**
- Hover effects on website cards
- Quick edit/view overlays
- Settings dropdown

---

### 4. **Theme Marketplace** (`/marketplace`)
**Browse and select from 50+ themes**

**Search & Filter:**
- Text search (across names and descriptions)
- Category filter (Business, Restaurant, Fitness, etc.)
- Style filter (Modern, Elegant, Bold, etc.)
- Results counter
- Clear filters button

**Theme Display:**
- Featured themes section
- Grid layout with theme cards
- Theme thumbnails with hover zoom
- Category and style badges
- Theme description
- Included pages list
- "Preview" button overlay
- "Use This Theme" CTA

**Preview Modal:**
- Full-screen theme preview
- Theme details sidebar
- Included pages list
- Quick "Use Theme" action

---

### 5. **Visual Editor** (`/editor/:siteId`)
**Professional code-free website editor**

**Layout:**
- Dark theme interface (professional look)
- Three-panel design:
  1. Left: Controls sidebar (320px)
  2. Center: Live preview
  3. Right: Page structure (hidden on smaller screens)

**Editor Features:**

#### Content Tab
- Page selector dropdown
- Section-based editing:
  - Hero title input
  - Hero subtitle textarea
  - Button text input
  - About section title
  - About section text
- Real-time preview updates

#### Style Tab
- Primary color picker + hex input
- Secondary color picker + hex input
- Font family dropdown (6 options)
- Reset to defaults button

#### Images Tab
- Hero background upload zone
- Logo upload zone
- Section image upload zones
- Drag-and-drop areas

**Preview Controls:**
- Desktop view (default)
- Tablet view (768px)
- Mobile view (375px)
- Smooth transitions between views

**AI Assistant:**
- Modal with gradient branding
- Text input for requests
- Quick action buttons:
  - Improve Text
  - SEO Optimize
  - Expand Content
  - Simplify
- Generate button

**Live Preview:**
- Real-time content updates
- Styled with user's color choices
- Font family changes
- Responsive preview
- Hero section preview
- About section preview
- Features grid preview

**Top Actions:**
- Back to dashboard
- Site name display
- Preview button
- Save changes
- Publish button

---

### 6. **Deployment** (`/deployment/:siteId`)
**Configure how and where to publish**

**Three Deployment Methods:**

#### A. Platform Hosting
- Subdomain input (validates format)
- Shows final URL (mybusiness.siteforge.com)
- Benefits list:
  - Free SSL certificate
  - Global CDN
  - 99.9% uptime
  - Automatic backups
- One-click deploy button

#### B. FTP/SFTP Deploy
- FTP host input
- Username/password
- Port configuration
- Remote path
- Security notice
- Test connection button
- Deploy to FTP button

#### C. Custom Domain
- Tabs: "Connect" vs "Purchase"
- Domain input field
- DNS configuration guide:
  - A record with copy button
  - CNAME record with copy button
- SSL certificate notice
- Verify domain button
- Connect button

**Additional Features:**
- Deployment history table
- Status indicators (green dots)
- Timestamps
- View deployment logs

---

### 7. **Billing & Subscription** (`/billing`)
**Manage payment and subscription**

**Current Plan Section:**
- Plan name and status badge
- Trial expiration date
- Usage statistics:
  - Websites (3 / Unlimited)
  - Storage (1.2 GB with progress bar)
  - Bandwidth (8.4 GB with progress bar)
  - Monthly visitors (2,450)
- Included features checklist
- Upgrade button

**Plan Selection:**
- Three pricing tiers:
  
  **Starter ($9/mo)**
  - 1 Website
  - All Themes
  - 10 GB Storage
  - 50 GB Bandwidth
  - SSL Certificate
  
  **Professional ($29/mo) - POPULAR**
  - 5 Websites
  - All Themes
  - 50 GB Storage
  - 200 GB Bandwidth
  - Priority Support
  
  **Enterprise ($99/mo)**
  - Unlimited Sites
  - Custom Themes
  - Unlimited Storage
  - Unlimited Bandwidth
  - 24/7 Support

**Sidebar:**
- Payment method card
  - Credit card icon
  - "No card on file" state
  - Add payment button
  
- Usage meters:
  - Storage progress bar
  - Bandwidth progress bar
  
- Quick stats cards:
  - Active Sites (3)
  - Visitors/mo (2.4K)
  - Growth (+24%)

**Billing History:**
- Table with columns:
  - Date
  - Description
  - Amount
  - Status badge
  - Download invoice button
- Historical records

**Trial Warning Banner:**
- Gradient orange/red background
- Days remaining
- Expiration date
- Upgrade CTA

---

### 8. **404 Not Found** (`/*`)
- Large "404" display
- Friendly error message
- "Go Home" button
- "My Dashboard" button
- Clean, minimal design

---

## 🎯 Design System

### Colors
- **Primary Blue**: #3B82F6 - Trust, professionalism
- **Secondary Purple**: #8B5CF6 - Creativity, premium
- **Success Green**: Status indicators, positive actions
- **Warning Orange**: Drafts, trial warnings
- **Danger Red**: Errors, offline status
- **Gray Scale**: UI elements, text hierarchy

### Typography
- Modern sans-serif stack
- Clear size hierarchy
- Readable line heights
- Appropriate font weights

### Components
- **Button**: 5 variants, 3 sizes
- **Card**: With header, body, footer
- **Badge**: 5 color variants, 2 sizes
- Consistent spacing and padding
- Smooth transitions and hover states

### Layout Patterns
- Sticky headers
- Card-based grids
- Modal overlays
- Dark editor interface
- Responsive breakpoints

---

## 💡 User Flows

### New User Journey
1. Land on homepage → See features/pricing
2. Sign up → Start free trial
3. Browse marketplace → Pick theme
4. Customize in editor → See live preview
5. Configure deployment → Publish
6. View on live URL

### Returning User Journey
1. Login → Dashboard
2. See all websites
3. Edit existing site
4. Deploy changes
5. Check billing/usage

### Upgrade Journey
1. See trial countdown
2. Multiple upgrade prompts
3. View pricing comparison
4. Select plan
5. Add payment method
6. Activate subscription

---

## 🚀 Technical Highlights

- **React Router v7**: Modern data-mode routing
- **TypeScript**: Type-safe interfaces
- **Tailwind CSS v4**: Utility-first styling
- **Lucide Icons**: Consistent icon system
- **Mock Data**: Realistic sample content
- **Responsive**: Mobile, tablet, desktop
- **Accessible**: Semantic HTML, ARIA labels
- **Performance**: Optimized images, lazy loading

---

## 📊 Mock Data Included

- **10 Themes** across multiple industries
- **3 Sample Websites** (various statuses)
- **Real images** from Unsplash
- **Realistic business names** and descriptions
- **Complete theme metadata** (category, style, pages)

---

## 🎨 UI/UX Best Practices

✅ Clear visual hierarchy  
✅ Consistent spacing and alignment  
✅ Intuitive navigation  
✅ Helpful empty states  
✅ Loading state patterns  
✅ Error handling UI  
✅ Confirmation modals  
✅ Success feedback  
✅ Progressive disclosure  
✅ Mobile-first responsive design  

---

## 🔧 Ready for Backend Integration

All pages are designed with backend integration in mind:

- Form submissions ready for API calls
- State management prepared for real data
- URL parameters for dynamic routing
- Webhook integration points (Stripe)
- File upload UI for S3/CloudFlare
- Authentication flow placeholders
- Real-time update patterns

---

## 📝 Developer Notes

**To extend this prototype:**

1. Connect forms to actual APIs
2. Implement authentication (JWT/OAuth)
3. Add database persistence (PostgreSQL)
4. Integrate payment system (Stripe)
5. Build deployment pipeline
6. Add AI integration (OpenAI)
7. Implement file storage (S3)
8. Add analytics tracking
9. Set up email service
10. Deploy to production hosting

**All the frontend UI is complete and ready to be connected to your backend services!**

---

Built with ❤️ for production-grade SaaS development
