# iRacing Ligue - Visual Brand Guide & Design System

## Overview

This comprehensive design system provides a racing-themed visual identity for the iRacing Ligue website. The system balances professional motorsport aesthetics with high-performance data visualization needs, creating an interface that feels native to the racing simulation environment.

## Design Philosophy

Our design philosophy centers on three core principles:

1. **Performance-First**: Every visual element should enhance data comprehension and quick decision-making
2. **Racing Heritage**: Visual language borrowed from motorsport HUDs, timing screens, and broadcast graphics
3. **Progressive Disclosure**: Complex racing data presented with smart information hierarchy

---

## Color Palette

### Primary Colors - Racing Red & Carbon
The primary palette reflects the intensity and precision of motorsport:

```css
--color-primary-900: #1a0505; /* Deep Racing Red */
--color-primary-800: #330a0a;
--color-primary-700: #4d1010;
--color-primary-600: #661515;
--color-primary-500: #cc2e2e; /* Core Brand Red */
--color-primary-400: #d64545;
--color-primary-300: #e05c5c;
--color-primary-200: #ea7373;
--color-primary-100: #f48a8a;
--color-primary-50: #ffa1a1;
```

### Secondary Colors - Carbon & Steel
Professional grays that evoke carbon fiber and racing materials:

```css
--color-secondary-900: #0f1114; /* Carbon Black */
--color-secondary-800: #1e2228; /* Steel Dark */
--color-secondary-700: #2d333c;
--color-secondary-600: #3c4450;
--color-secondary-500: #4b5564; /* Neutral Steel */
--color-secondary-400: #64748b;
--color-secondary-300: #7d8ba3;
--color-secondary-200: #96a2bb;
--color-secondary-100: #afb9d3;
--color-secondary-50: #c8d0eb;
```

### Accent Colors - Racing Performance
High-energy colors for highlights and status indicators:

```css
--color-accent-electric: #00d4ff; /* Electric Blue */
--color-accent-neon: #39ff14;     /* Neon Green */
--color-accent-gold: #ffd700;     /* Championship Gold */
--color-accent-orange: #ff6b35;   /* Track Limit Orange */
--color-accent-purple: #8b5cf6;   /* Fastest Lap Purple */
```

### Racing-Specific Color Assignments
Colors with semantic meaning in racing context:

```css
--color-fastest-lap: var(--color-accent-purple);
--color-pole-position: var(--color-accent-gold);
--color-dnf: var(--color-danger);
--color-pit-lane: var(--color-accent-orange);
--color-safety-rating-a: var(--color-success);
--color-safety-rating-b: var(--color-accent-electric);
--color-safety-rating-c: var(--color-accent-gold);
--color-safety-rating-d: var(--color-warning);
--color-safety-rating-rookie: var(--color-secondary-300);
```

---

## Typography System

### Font Stack Strategy

**Display Font (Headers & UI Labels)**
- **Orbitron**: Futuristic, technical aesthetic perfect for racing applications
- Fallback: Segoe UI (Windows), San Francisco (macOS)

**Body Font (Content & Interface)**
- **Rajdhani**: Clean, condensed sans-serif optimized for data-dense interfaces
- Fallback: Inter, system fonts

**Monospace Font (Data & Timing)**
- **JetBrains Mono**: Excellent for lap times, telemetry data, and code
- Fallback: Monaco, Consolas

### Font Size Scale (Fluid)
```css
--font-size-xs: clamp(0.75rem, 0.7rem + 0.2vw, 0.8rem);
--font-size-sm: clamp(0.875rem, 0.8rem + 0.3vw, 0.95rem);
--font-size-base: clamp(1rem, 0.95rem + 0.4vw, 1.125rem);
--font-size-lg: clamp(1.125rem, 1.05rem + 0.5vw, 1.3rem);
--font-size-xl: clamp(1.25rem, 1.15rem + 0.6vw, 1.5rem);
--font-size-2xl: clamp(1.5rem, 1.3rem + 0.8vw, 1.875rem);
--font-size-3xl: clamp(1.875rem, 1.6rem + 1vw, 2.25rem);
--font-size-4xl: clamp(2.25rem, 1.9rem + 1.3vw, 3rem);
--font-size-5xl: clamp(3rem, 2.5rem + 1.8vw, 4rem);
```

### Typography Usage Guidelines

**Headers (H1-H6)**
- Use Orbitron for all headers
- Bold weight (700) for visual hierarchy
- Tight line-height (1.1) for impact
- Reserved for page titles, section headers

**Body Text**
- Rajdhani for all body content
- Normal weight (400) for readability
- Standard line-height (1.5) for comfort
- Secondary color for reduced prominence

**Data Display**
- JetBrains Mono for timing data, positions, points
- Medium to bold weights for emphasis
- Consistent alignment for table data
- Electric blue accent for key metrics

---

## Layout & Spacing System

### Container Sizes
```css
--container-sm: 640px;   /* Mobile landscape */
--container-md: 768px;   /* Tablet */
--container-lg: 1024px;  /* Small desktop */
--container-xl: 1280px;  /* Standard desktop */
--container-2xl: 1536px; /* Large desktop */
```

### Spacing Scale (8px Base)
```css
--space-1: 0.25rem;  /* 4px - Fine adjustments */
--space-2: 0.5rem;   /* 8px - Base unit */
--space-3: 0.75rem;  /* 12px - Small gaps */
--space-4: 1rem;     /* 16px - Standard spacing */
--space-6: 1.5rem;   /* 24px - Section spacing */
--space-8: 2rem;     /* 32px - Large spacing */
--space-12: 3rem;    /* 48px - Component separation */
--space-16: 4rem;    /* 64px - Major sections */
```

### Grid System
- Flexible CSS Grid with standardized gaps
- 12-column system for complex layouts
- Responsive breakpoints at 640px, 768px, 1024px, 1280px, 1536px
- Mobile-first approach with progressive enhancement

---

## Component Library

### Buttons

#### Primary Button (Call-to-Action)
```html
<button class="btn btn--primary">Join Race</button>
```
- Racing red background with glow effect
- White text, uppercase transform
- Hover: Subtle lift animation + enhanced glow
- Use for: Primary actions, race registration, key CTAs

#### Secondary Button (Standard Actions)
```html
<button class="btn btn--secondary">View Results</button>
```
- Card background with primary border on hover
- Adapts to current theme
- Use for: Navigation, secondary actions, toggles

#### Racing Button (Special Actions)
```html
<button class="btn btn--racing">Start Engine</button>
```
- Gradient background with animated shine effect
- Premium feel for special features
- Use for: Premium features, special events, championships

#### Accent Button (Highlights)
```html
<button class="btn btn--accent">Live Timing</button>
```
- Electric blue background
- High contrast for important actions
- Use for: Real-time features, notifications, alerts

### Cards

#### Standard Card
```html
<div class="card">
  <div class="card__header">
    <h3 class="card__title">Race Results</h3>
    <p class="card__subtitle">Monza GP - Round 6</p>
  </div>
  <div class="card__content">
    <!-- Content here -->
  </div>
  <div class="card__footer">
    <!-- Actions here -->
  </div>
</div>
```

#### Racing Card (Enhanced)
```html
<div class="card card--racing">
  <!-- Includes gradient accent stripe -->
</div>
```

### Forms

#### Standard Input
```html
<div class="form-group">
  <label class="form-label">Driver Name</label>
  <input type="text" class="form-input" placeholder="Enter your name">
</div>
```

#### Racing Input (Enhanced)
```html
<input type="text" class="form-input form-input--racing">
```

### Tables & Data Display

#### Leaderboard Table
```html
<div class="table-container">
  <table class="table table--leaderboard">
    <thead class="table__header">
      <tr>
        <th class="table__header-cell">POS</th>
        <th class="table__header-cell">DRIVER</th>
        <th class="table__header-cell">TIME</th>
        <th class="table__header-cell">GAP</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table__row">
        <td class="table__cell table__cell--center">1</td>
        <td class="table__cell">Lewis Hamilton</td>
        <td class="table__cell table__cell--numeric">1:20.123</td>
        <td class="table__cell table__cell--numeric">-</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Racing-Specific Components

#### Driver Profile Card
```html
<div class="driver-profile">
  <div class="driver-profile__header">
    <img class="driver-profile__avatar" src="avatar.jpg" alt="Driver">
    <div>
      <h2 class="driver-profile__name">Max Verstappen</h2>
      <p class="driver-profile__country">Netherlands</p>
    </div>
  </div>
  
  <div class="driver-stats">
    <div class="driver-stat">
      <span class="driver-stat__value">2847</span>
      <span class="driver-stat__label">iRating</span>
    </div>
    <div class="driver-stat">
      <span class="driver-stat__value safety-rating safety-rating--a">A</span>
      <span class="driver-stat__label">Safety</span>
    </div>
  </div>
</div>
```

#### Safety Rating Badge
```html
<span class="safety-rating safety-rating--a">A</span>
<span class="safety-rating safety-rating--b">B</span>
<span class="safety-rating safety-rating--c">C</span>
<span class="safety-rating safety-rating--d">D</span>
<span class="safety-rating safety-rating--rookie">R</span>
```

#### iRating Display
```html
<span class="irating">2847</span>
<span class="irating irating--high">4200</span>
<span class="irating irating--pro">6800</span>
```

#### Race Result Row
```html
<div class="race-result">
  <div class="race-result__position race-result__position--podium">1</div>
  <div class="race-result__driver">Lewis Hamilton</div>
  <div class="race-result__time">1:20.123</div>
  <div class="race-result__gap">-</div>
  <div class="race-result__fastest-lap">✓</div>
</div>
```

#### Championship Standings
```html
<div class="standings-table">
  <div class="standings-header">
    <h2 class="standings-title">Championship Standings</h2>
  </div>
  
  <div class="standings-row">
    <div class="standings-position standings-position--champion">1</div>
    <div class="standings-driver">
      <span class="standings-driver__name">Max Verstappen</span>
    </div>
    <div class="safety-rating safety-rating--a">A</div>
    <div class="standings-points">387</div>
    <div class="irating">4250</div>
  </div>
</div>
```

---

## Theme System

### Dark Theme (Default)
Optimized for extended viewing sessions and professional esports environments:

```css
--bg-primary: var(--color-secondary-900);
--bg-secondary: var(--color-secondary-800);
--text-primary: #ffffff;
--text-secondary: var(--color-secondary-100);
```

### Light Theme
Clean alternative for daytime use and official presentations:

```css
.theme-light {
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --text-primary: var(--color-secondary-900);
  --text-secondary: var(--color-secondary-700);
}
```

### Theme Implementation
```javascript
// Toggle theme
document.body.classList.toggle('theme-light');
document.body.classList.toggle('theme-dark');
```

---

## Animation & Interaction Guidelines

### Transition Timing
```css
--transition-fast: 150ms ease;    /* UI feedback */
--transition-normal: 250ms ease;  /* Standard interactions */
--transition-slow: 350ms ease;    /* Complex animations */
```

### Hover Effects
- Subtle elevation (2px translateY)
- Border color transitions to primary
- Glow effects for racing-themed elements
- Never exceed 350ms duration

### Loading States
- Use CSS animations for spinners
- Skeleton loading for data tables
- Pulse animation for real-time data

---

## Responsive Design Strategy

### Mobile First Approach
- Base styles target 320px+ devices
- Progressive enhancement for larger screens
- Touch-friendly tap targets (44px minimum)

### Breakpoint Strategy
```css
/* Mobile: 320px - 639px (base styles) */
/* Tablet: 640px - 767px */
@media (min-width: 640px) { /* ... */ }

/* Small Desktop: 768px - 1023px */
@media (min-width: 768px) { /* ... */ }

/* Desktop: 1024px - 1279px */
@media (min-width: 1024px) { /* ... */ }

/* Large Desktop: 1280px+ */
@media (min-width: 1280px) { /* ... */ }
```

### Mobile Adaptations
- Grid columns collapse: 4→2→1
- Tables show essential columns only
- Driver stats stack vertically
- Navigation becomes hamburger menu
- Touch-optimized spacing increases

---

## Data Visualization Guidelines

### Lap Time Display
- Always use monospace font
- Format: M:SS.mmm (1:20.123)
- Color fastest times with purple accent
- Show gaps with + prefix (+0.456)

### Position Numbers
- Large, bold display font
- Podium positions get gold gradient
- Center alignment in fixed-width containers
- Special treatment for P1 (champion styling)

### Safety Ratings
- Colored badges with letter grades
- Consistent 32px × 32px sizing
- Border matches background color
- Tooltip with numeric SR value

### iRating Values
- Monospace font for alignment
- Color coding: <2000 white, 2000-4000 blue, 4000+ gold, 6000+ purple
- Subtle glow effect for high ratings
- Group thousands with commas (2,847)

### Race Status Indicators
- DNF: Red with strikethrough
- DSQ: Red with warning icon
- Fastest Lap: Purple with checkmark
- Pole Position: Gold star
- Penalties: Orange with time delta

---

## Accessibility Standards

### Color & Contrast
- WCAG AA compliant contrast ratios (4.5:1 minimum)
- Never rely solely on color for information
- Provide text alternatives for color-coded status
- Test with colorblind simulation tools

### Typography
- Minimum 14px font size for body text
- Maximum 75 characters per line
- Sufficient line spacing (1.5 minimum)
- Scalable font sizes with clamp()

### Interaction
- Focus indicators visible and consistent
- Keyboard navigation for all features
- Screen reader friendly markup
- Touch targets 44px minimum on mobile

### Motion & Animation
- Respect prefers-reduced-motion
- Provide animation toggle controls
- Essential animations only for data updates
- Never flash faster than 3Hz

---

## Implementation Guidelines

### CSS Import Order
```css
/* 1. Design System */
@import 'index.css';
/* 2. Component Library */
@import 'components.css';
/* 3. Page-specific styles */
@import 'pages.css';
```

### Custom Properties Usage
Always use CSS custom properties for consistency:
```css
/* ✅ Good */
background: var(--bg-card);
color: var(--text-primary);
padding: var(--space-4);

/* ❌ Avoid */
background: #1e2228;
color: white;
padding: 16px;
```

### Component Naming Convention
Follow BEM methodology with racing context:
```css
.component-name { }
.component-name--modifier { }
.component-name__element { }
.component-name__element--modifier { }
```

### JavaScript Integration
```javascript
// Theme detection and management
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme') || 
  (prefersDark.matches ? 'dark' : 'light');

document.body.classList.add(`theme-${currentTheme}`);
```

---

## Performance Considerations

### Font Loading Strategy
```html
<!-- Preload critical fonts -->
<link rel="preload" href="orbitron.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="rajdhani.woff2" as="font" type="font/woff2" crossorigin>
```

### CSS Organization
- Critical styles inline in HTML head
- Component styles loaded per route
- Utility classes bundled separately
- Dark theme as separate chunk

### Asset Optimization
- Use WebP for images with fallbacks
- Optimize SVG icons and remove unused code
- Implement proper caching headers
- Consider CSS-in-JS for dynamic themes

---

## Brand Voice & Content Guidelines

### Writing Style
- **Technical but approachable**: Use racing terminology but explain when necessary
- **Confident and precise**: Reflect the precision of motorsport
- **Data-driven**: Let numbers tell the story
- **Community-focused**: Emphasize the league aspect

### Terminology
- Use iRacing-specific terms: iRating, Safety Rating, SOF (Strength of Field)
- Prefer "driver" over "player" or "user"
- Use proper track names and configurations
- Include car model years and specifications

### Error Messages
- Clear, actionable feedback
- Racing metaphors where appropriate ("That's a DNF! Please try again")
- Provide specific next steps
- Maintain encouraging tone even for errors

---

## Logo & Branding Concepts

### Visual Identity Direction
While no official logo is provided in this guide, the recommended approach would incorporate:

1. **Geometric typography**: Bold, angular letterforms
2. **Racing elements**: Subtle checkered flag patterns, track curves, or timing elements
3. **Color integration**: Primary racing red with electric blue accents
4. **Scalability**: Works from favicon size to large displays
5. **Versatility**: Strong performance in both light and dark themes

### Logo Usage Guidelines
- Maintain clear space equivalent to the logo's height
- Never distort proportions or skew
- Use provided color variations for different backgrounds
- Ensure minimum size maintains legibility
- Consider animated version for digital use

---

## File Structure & Organization

### CSS Architecture
```
src/
├── styles/
│   ├── index.css          # Design tokens & base styles
│   ├── components.css     # Component library
│   ├── utilities.css      # Utility classes
│   └── themes/
│       ├── dark.css       # Dark theme overrides
│       └── light.css      # Light theme overrides
```

### Component Organization
```
src/components/
├── UI/                    # Basic UI components
│   ├── Button/
│   ├── Card/
│   ├── Table/
│   └── Form/
├── Racing/                # Racing-specific components
│   ├── DriverProfile/
│   ├── RaceResults/
│   ├── Leaderboard/
│   └── SafetyRating/
└── Layout/                # Layout components
    ├── Header/
    ├── Navigation/
    └── Container/
```

---

## Future Considerations

### Planned Enhancements
1. **Motion system**: Refined animation library for data transitions
2. **Icon library**: Custom racing-themed iconography
3. **Chart components**: Advanced data visualization components
4. **Mobile app adaptation**: React Native component variants
5. **Accessibility audit**: Comprehensive WCAG 2.1 AAA compliance review

### Scalability Considerations
- Component API designed for future customization
- Theme system supports unlimited color schemes
- Typography scale accommodates additional sizes
- Spacing system allows for micro-adjustments
- Performance optimized for real-time data updates

This design system provides a solid foundation for building a professional, engaging iRacing league platform that honors the precision and excitement of virtual motorsport while delivering exceptional user experience across all devices and contexts.