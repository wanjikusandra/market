# Design Guidelines: Cannabis Marketplace Platform

## Design Approach

**Reference-Based Approach:** Drawing inspiration from Etsy (marketplace trust), Shopify (clean product displays), and Airbnb (seller profiles and ratings). The aesthetic should be professional, botanical, and sophisticated—avoiding stereotypical cannabis imagery in favor of a modern wellness/apothecary feel.

## Typography

**Font Families:**
- Primary (Headings): "Inter" - clean, modern, professional
- Secondary (Body): "Inter" - maintain consistency
- Accent (Product Names/Special): "Playfair Display" - adds sophistication

**Hierarchy:**
- Hero Headline: text-5xl to text-7xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Product Titles: text-xl, font-semibold
- Product Descriptions: text-base, font-normal
- Labels/Metadata: text-sm, font-medium
- Micro-copy: text-xs, font-normal

## Layout System

**Spacing Primitives:** Use Tailwind units of 3, 4, 6, 8, 12, 16, 20
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Grid gaps: gap-4, gap-6, gap-8
- Element margins: mb-3, mb-6, mb-12

**Container Strategy:**
- Page containers: max-w-7xl mx-auto px-4
- Product grids: max-w-6xl
- Content sections: max-w-4xl
- Navigation: w-full with inner max-w-7xl

## Component Library

### Navigation
- Sticky header with transparent-to-solid transition on scroll
- Logo left, main navigation center (Browse, Categories, Sell, About)
- Right: Search icon, Cart (with item count badge), Account avatar
- Mobile: Hamburger menu with slide-out drawer
- Category mega-menu on hover: Flower, Edibles, Concentrates, Accessories, Wellness

### Hero Section
- Full-width, 85vh height on desktop
- High-quality lifestyle image showing natural, wellness-focused environment (NOT cannabis leaves)
- Centered content overlay with blur-backdrop buttons
- Headline + subheadline + dual CTA (Shop Now, Learn More)
- Trust indicators below: "Licensed Dispensaries Only", "Lab Tested", "Secure Checkout"

### Product Grid
- 4-column grid (lg), 3-column (md), 2-column (sm), 1-column (mobile)
- Product cards: Image (4:3 ratio), strain type badge, product name, seller name with star rating, price, quick-view button
- Hover: Subtle lift (shadow increase), quick-add to cart appears
- Filters sidebar (left): Category, Strain Type (Indica/Sativa/Hybrid), THC/CBD Range, Price Range, Seller Rating
- Sort dropdown (top-right): Newest, Price Low-High, Price High-Low, Highest Rated

### Product Detail Page
- Two-column layout: Image gallery (left 60%), Product info (right 40%)
- Image gallery: Main image with thumbnail strip below, zoom on click
- Product info stack: Category badge, product name, seller profile (avatar + name + rating), price, strain details (THC%, CBD%, type), description, quantity selector, Add to Cart + Buy Now buttons
- Below fold: Tabs for Product Details, Lab Results, Reviews, Seller Info
- Related products carousel at bottom

### Seller Dashboard
- Left sidebar navigation: Overview, Listings, Orders, Analytics, Profile, Settings
- Main content area: Stats cards (total sales, active listings, pending orders, rating)
- Product management table: Image thumbnail, name, category, price, stock, status, actions (edit/delete)
- Add New Product: Multi-step form with image upload, product details, pricing, inventory

### Shopping Cart
- Slide-out drawer from right
- Cart items: Product thumbnail, name, seller, quantity controls, price, remove
- Subtotal + estimated tax + total
- Checkout button (primary), Continue Shopping (secondary)
- Empty state: Illustration + "Your cart is empty" + Browse Products button

### User Profiles
- Cover image area with avatar overlay (bottom-left)
- Profile stats: Member since, Total sales, Rating, Response time
- About section + verification badges
- Product listings grid
- Reviews/ratings section

### Trust & Verification Elements
- Verified seller badges (checkmark icon)
- Lab test certificates (PDF icon)
- Rating stars (filled/half/empty)
- Secure payment icons in footer
- Age verification modal on first visit

### Forms
- Clean, minimal design with floating labels
- Input fields: border-2, rounded-lg, focus:ring-2 treatment
- Consistent height (h-12 for text inputs)
- Checkbox/radio with custom styling
- Error states: red border + error message below
- Success states: green checkmark icon

### Buttons
**Primary CTA:** Large (px-8 py-4), rounded-full, font-semibold, shadow-lg
**Secondary:** Outlined version with border-2
**Tertiary:** Text-only with underline on hover
**Icon buttons:** Circular, p-3, for actions like favorite/share

### Cards & Containers
- Consistent rounded-xl corners
- Subtle shadow (shadow-sm default, shadow-md hover)
- White backgrounds with subtle border
- Padding: p-6 for content cards

## Images

**Hero Section:**
- Large, professional lifestyle image showing wellness environment (yoga studio, modern apothecary, botanical garden, clean wellness space)
- Should evoke trust, health, and natural products
- Aspect ratio: 16:9, full-bleed

**Product Images:**
- Clean, white background product photography
- Consistent lighting and angles
- 4:3 aspect ratio for grid consistency
- Multiple angles for product detail pages

**Category Banners:**
- Artistic, close-up botanical photography
- Abstract, nature-inspired backgrounds
- NOT stereotypical cannabis leaf imagery

**About/Team Sections:**
- Professional headshots for team
- Licensed facility photos for trust building
- Lab/testing environment photos

## Accessibility & Interactions

- Focus states: Visible ring-2 outline for keyboard navigation
- Sufficient color contrast (WCAG AA minimum)
- Skip-to-content link for screen readers
- Alt text for all product images
- Aria labels for icon-only buttons
- Keyboard-accessible modals and dropdowns
- Loading states with subtle skeleton screens
- Toast notifications for cart actions (slide in from top-right)

## Animations (Minimal & Purposeful)

- Smooth page transitions (fade)
- Cart drawer: slide-in animation
- Product cards: subtle scale on hover (scale-105)
- Button hover: slight opacity change
- Modal: fade-in with backdrop blur
- NO parallax, NO scroll-triggered animations, NO auto-playing carousels

## Key Design Principles

1. **Professional Over Playful:** Sophisticated botanical aesthetic, not recreational
2. **Trust First:** Prominent verification, ratings, security indicators
3. **Product Hero:** Beautiful product photography takes center stage
4. **Clean Navigation:** Easy filtering and category browsing
5. **Seller Empowerment:** Robust tools for managing listings and orders
6. **Mobile Excellence:** Touch-friendly, responsive design for on-the-go browsing