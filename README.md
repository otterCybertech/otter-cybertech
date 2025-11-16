# Otter Cybertech - Cybersecurity Portfolio Website

A modern, high-performance cybersecurity company website built with Next.js 14, featuring a dark 3D interactive theme optimized for non-technical developers.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn package manager
- Git

### Installation

**Windows (PowerShell):**

```powershell
git clone <your-repo-url>
cd otter-cybertech
npm install
npm run dev
```

**macOS/Linux:**

```bash
git clone <your-repo-url>
cd otter-cybertech
npm install
npm run dev
```

Visit `http://localhost:3000` to see your website.

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** React Three Fiber
- **Animations:** Framer Motion
- **Image Optimization:** Sharp
- **Analytics:** Plausible (privacy-friendly)
- **Deployment:** Vercel
- **CI/CD:** GitHub Actions

## 📁 Project Structure

```
otter-cybertech/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── layout.tsx         # Root layout with navigation
│   │   ├── page.tsx           # Homepage
│   │   └── about/             # About page
│   ├── components/            # React components
│   │   ├── HeroSection.tsx    # 3D hero with animations
│   │   ├── Hero3D.tsx         # Three.js 3D background
│   │   ├── Navigation.tsx     # Main navigation
│   │   ├── ServicesSection.tsx # Services showcase
│   │   ├── FAQSection.tsx     # Interactive FAQ
│   │   ├── Footer.tsx         # Site footer
│   │   └── ui/                # Reusable UI components
│   ├── lib/                   # Utilities and constants
│   ├── types/                 # TypeScript type definitions
│   └── styles/                # Additional styles
├── public/                    # Static assets
└── .github/workflows/         # CI/CD configuration
```

## 🎨 Design Features

### Cybersecurity Dark Theme

- **Primary Colors:** Cyber blue (#00f5ff), Neon green (#39ff14)
- **Background:** Dark gradient with subtle grid patterns
- **Typography:** Inter font for optimal readability
- **Animations:** Smooth micro-interactions with Framer Motion

### Interactive 3D Elements

- Floating geometric shapes with React Three Fiber
- Particle systems for atmospheric effects
- Responsive 3D canvas that adapts to screen size
- Hardware-accelerated WebGL rendering

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel:**

   ```bash
   npm i -g vercel
   vercel
   ```

2. **Environment Variables (Optional):**

   ```
   NEXT_PUBLIC_PLAUSIBLE_DOMAIN=your-domain.com
   ```

3. **Automatic Deployment:**
   - Push to `main` branch triggers production deployment
   - Pull requests create preview deployments

### GitHub Actions CI/CD

The project includes automated workflows:

- **Testing:** TypeScript compilation, linting, build verification
- **Security:** npm audit for vulnerabilities
- **Deployment:** Automatic Vercel deployment on merge

## 🛡️ Security Features

### Security Headers

- Content Security Policy (CSP)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer Policy: strict-origin-when-cross-origin

### Privacy Compliance

- Plausible Analytics (GDPR compliant)
- No tracking cookies
- Privacy-first data handling

### Performance Optimization

- Image optimization with Sharp
- Lazy loading for all images
- Code splitting and tree shaking
- Optimized bundle sizes

## 📊 Performance Metrics

Target Lighthouse scores:

- **Performance:** 95+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 95+

Current build metrics:

- Homepage bundle: ~400 kB (gzipped)
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s

## 📝 Content Management

### Adding New Services

Edit `/src/lib/constants.ts`:

```typescript
export const SERVICES: Service[] = [
  {
    id: "new-service",
    title: "New Service",
    description: "Service description",
    features: ["Feature 1", "Feature 2"],
    icon: "shield-check", // Available: shield-check, users, database, search
  },
];
```

### Updating FAQ

Edit the `FAQS` array in `/src/lib/constants.ts`:

```typescript
export const FAQS: FAQ[] = [
  {
    question: "Your question here?",
    answer: "Your answer here (keep under 30 words for best UX).",
  },
];
```

### Company Information

Update `/src/lib/constants.ts`:

```typescript
export const COMPANY_INFO = {
  name: "Your Company Name",
  tagline: "Your tagline (10 words max)",
  description: "Your description (single sentence)",
  // ... contact details
};
```

## 🎭 Customization

### Colors

Edit CSS variables in `/src/app/globals.css`:

```css
:root {
  --cyber-blue: #00f5ff;
  --cyber-green: #39ff14;
  --cyber-purple: #bf00ff;
  /* ... other colors */
}
```

### 3D Effects

Modify `/src/components/Hero3D.tsx`:

- Adjust particle count for performance
- Change geometric shapes
- Modify animation speeds

## 🧪 Testing

### Local Testing

```bash
# Build test
npm run build

# Type checking
npx tsc --noEmit

# Lighthouse CLI (install globally)
npm install -g @lhci/cli
lhci autorun --upload.target=temporary-public-storage
```

### Cross-browser Testing

- Chrome/Chromium (primary)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### Common Issues

**Build Errors:**

- Check TypeScript errors: `npx tsc --noEmit`
- Verify all imports are correct
- Ensure all required dependencies are installed

**3D Performance:**

- Reduce particle count in `Hero3D.tsx`
- Lower animation frame rates
- Add loading states for mobile devices

**Styling Issues:**

- Clear browser cache
- Check Tailwind CSS configuration
- Verify custom CSS imports

## 📞 Support

For questions about this codebase:

1. Check the troubleshooting section above
2. Review the Next.js documentation
3. Check component-specific comments in the code

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

Built with ❤️ for cybersecurity professionals who want to focus on security, not web development.
