# Portfolio Hero & About Section

A modern, responsive portfolio website featuring a hero section and about section with accessibility features.

## Features

### Hero Section
- Full-screen hero with name, title, and professional summary
- Profile image with animated gradient background
- Call-to-action buttons (Download Resume, Contact Me)
- Social media links (GitHub, LinkedIn, Twitter)
- Location and availability status
- Smooth scroll to About section
- Fade-in animation on load

### About Section
- Detailed professional bio
- Skills organized by category (Frontend, Backend, Tools)
- Career highlights and statistics
- Intersection Observer for scroll-triggered animations
- Email contact link

### Contact Section
- Simple contact interface
- Email CTA button
- Social media links
- Smooth scroll anchor target

## Technical Implementation

### Modern React Patterns
- Functional components throughout
- React Hooks:
  - `useState` for component state
  - `useEffect` for side effects and animations
  - `useRef` for DOM references
  - Intersection Observer API for scroll animations

### Accessibility Features
- Semantic HTML5 elements (`<section>`, `<main>`, `<nav>`)
- ARIA labels on all interactive elements
- ARIA-hidden on decorative icons
- Proper heading hierarchy (h1, h2, h3, h4)
- Focus indicators on all interactive elements
- High color contrast ratios
- Keyboard navigation support
- Screen reader friendly

### Responsive Design
- Mobile-first approach using Tailwind CSS
- Breakpoints: sm (640px), lg (1024px)
- Flexible grid layouts
- Responsive typography
- Touch-friendly button sizes
- Optimized images

### Performance
- Lazy loading considerations
- CSS animations using GPU acceleration
- Efficient re-renders with React hooks
- Smooth scroll behavior

## Centralized Bio Data

All personal information is stored in `/src/data/bio.js`:
- Name
- Title
- Summary
- Email
- Profile image
- Social media links
- Resume information
- Location
- Availability status

This allows for easy updates without modifying component code.

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx        # Hero section component
│   ├── About.jsx       # About section component
│   └── Contact.jsx     # Contact section component
├── data/
│   └── bio.js          # Centralized bio data
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles with Tailwind
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Technologies

- React 18.2
- Vite 5.0
- Tailwind CSS 3.4
- ESLint
- PostCSS

## Browser Support

Modern browsers with ES2020+ support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Customization

1. Update personal information in `/src/data/bio.js`
2. Modify color scheme in `tailwind.config.js`
3. Add or remove sections in `App.jsx`
4. Customize animations and transitions in component files
