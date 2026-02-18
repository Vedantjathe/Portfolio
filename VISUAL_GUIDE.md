# Visual Design Guide

## 🎨 Color Palette

### Primary Colors
```
Primary:       #6366f1 (Indigo)
Primary Dark:  #4f46e5 (Darker Indigo)
Secondary:     #8b5cf6 (Purple)
Accent:        #06b6d4 (Cyan)
```

### Background Colors
```
Dark:          #0f172a (Slate 900)
Darker:        #020617 (Slate 950)
Card BG:       #1e293b (Slate 800)
Border:        #1e293b (Slate 800)
```

### Text Colors
```
Primary:       #f1f5f9 (Slate 100)
Secondary:     #cbd5e1 (Slate 300)
Muted:         #94a3b8 (Slate 400)
```

### Gradients
```
Gradient 1:    Purple to Indigo (135deg)
Gradient 2:    Pink to Red (135deg)
Gradient 3:    Blue to Cyan (135deg)
```

## 📐 Layout Structure

### Desktop View (> 968px)
```
┌─────────────────────────────────────┐
│         Navbar (Sticky)             │
├─────────────────────────────────────┤
│                                     │
│  Hero Section (Full Height)         │
│  ┌──────────┐    ┌──────────┐      │
│  │   Text   │    │   Code   │      │
│  │  Content │    │ Snippet  │      │
│  └──────────┘    └──────────┘      │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  About Section                      │
│  ┌──────────────┐  ┌──────┐        │
│  │              │  │Stats │        │
│  │ Description  │  │Cards │        │
│  │              │  └──────┘        │
│  └──────────────┘                  │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Skills Section                     │
│  ┌────────┐ ┌────────┐ ┌────────┐  │
│  │Frontend│ │Backend │ │ Tools  │  │
│  │ Skills │ │ Skills │ │ Skills │  │
│  └────────┘ └────────┘ └────────┘  │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Experience Section (Timeline)      │
│  │                                  │
│  ●── Company 1 (Latest)             │
│  │                                  │
│  ●── Company 2                      │
│  │                                  │
│  ●── Company 3                      │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Projects Section                   │
│  ┌──────────┐  ┌──────────┐        │
│  │ Project  │  │ Project  │        │
│  │    1     │  │    2     │        │
│  └──────────┘  └──────────┘        │
│  ┌──────────┐  ┌──────────┐        │
│  │ Project  │  │ Project  │        │
│  │    3     │  │    4     │        │
│  └──────────┘  └──────────┘        │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Contact Section                    │
│  ┌──────────┐    ┌──────────┐      │
│  │ Contact  │    │ Contact  │      │
│  │   Info   │    │   Form   │      │
│  └──────────┘    └──────────┘      │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Footer                             │
│  ┌────┐ ┌────────┐ ┌──────────┐    │
│  │Logo│ │ Links  │ │ Contact  │    │
│  └────┘ └────────┘ └──────────┘    │
│                                     │
└─────────────────────────────────────┘
```

### Mobile View (< 640px)
```
┌───────────────┐
│    Navbar     │
│  ☰ (Hamburger)│
├───────────────┤
│               │
│  Hero Text    │
│               │
│  Code Snippet │
│               │
│  CTA Buttons  │
│               │
├───────────────┤
│               │
│  About Text   │
│               │
│  Stat Cards   │
│  (Stacked)    │
│               │
├───────────────┤
│               │
│  Skills       │
│  (Stacked)    │
│               │
├───────────────┤
│               │
│  Experience   │
│  (Timeline)   │
│               │
├───────────────┤
│               │
│  Projects     │
│  (Stacked)    │
│               │
├───────────────┤
│               │
│  Contact      │
│  (Stacked)    │
│               │
├───────────────┤
│               │
│  Footer       │
│  (Stacked)    │
│               │
└───────────────┘
```

## 🎭 Component Styles

### Navbar
- **Position**: Fixed top, sticky
- **Background**: Transparent → Glass morphism on scroll
- **Height**: 80px → 64px on scroll
- **Logo**: Gradient text with dot accent
- **Links**: Underline animation on hover
- **Mobile**: Slide-in menu from right

### Hero Section
- **Height**: 100vh (full viewport)
- **Layout**: Two columns (text + visual)
- **Name**: Large gradient text (4rem)
- **Title**: 2.5rem, white
- **Description**: 1.1rem, secondary color
- **Buttons**: Primary (filled) + Secondary (outlined)
- **Social Icons**: Rounded squares with hover lift

### About Section
- **Background**: Dark slate
- **Layout**: Text (60%) + Stats (40%)
- **Stats Cards**: 2x2 grid, hover lift effect
- **Highlight Cards**: Icon + text, border on hover
- **Text**: Highlighted keywords in primary color

### Skills Section
- **Background**: Darker slate
- **Layout**: 3-column grid (responsive)
- **Category Cards**: Elevated cards with hover
- **Progress Bars**: Animated fill with shimmer
- **Icons**: Brand colors for each technology
- **Summary Cards**: Gradient background

### Experience Section
- **Background**: Dark slate
- **Timeline**: Vertical gradient line
- **Markers**: Pulsing dots on timeline
- **Cards**: Slide on hover, accent border
- **App Links**: Pill-shaped buttons
- **Tech Tags**: Rounded pills with hover

### Projects Section
- **Background**: Darker slate
- **Layout**: 2-column grid (responsive)
- **Cards**: Image overlay on hover
- **Featured Badge**: Top-right gradient badge
- **Images**: Zoom effect on hover
- **Overlay**: Fade in with action buttons
- **Tech Icons**: Large icons with hover

### Contact Section
- **Background**: Dark slate
- **Layout**: Info (40%) + Form (60%)
- **Info Cards**: Icon + text, slide on hover
- **Form**: Dark inputs with focus glow
- **Social Links**: Large cards with brand colors
- **Submit Button**: Full width, gradient

### Footer
- **Background**: Dark slate
- **Border**: Top border line
- **Layout**: 3-column grid (responsive)
- **Logo**: Same as navbar
- **Links**: Hover slide effect
- **Social Icons**: Rounded squares
- **Heart**: Animated heartbeat

## ✨ Animation Effects

### On Scroll
```
Hero:       Fade in up (0.8s)
About:      Fade in left/right (0.8s)
Skills:     Fade in with stagger
Experience: Fade in right (0.6s)
Projects:   Fade in up (0.8s)
Contact:    Fade in left/right (0.8s)
```

### On Hover
```
Cards:          Lift up (-5px to -10px)
Buttons:        Lift up (-2px to -3px)
Links:          Underline expand
Social Icons:   Lift + color change
Project Images: Scale (1.1x)
Skill Items:    Slide right (5px)
Tech Tags:      Lift + background change
```

### Continuous
```
Wave Emoji:     Rotate animation (2s loop)
Gradient Text:  Shift animation (3s loop)
Glow Effect:    Pulse animation (3s loop)
Timeline Dots:  Pulse animation (2s loop)
Progress Bars:  Shimmer animation (2s loop)
Heart Icon:     Heartbeat (1.5s loop)
Scroll Mouse:   Bounce (2s loop)
```

## 🔤 Typography

### Font Family
```
Primary: 'Inter', sans-serif
Code:    'Courier New', monospace
```

### Font Sizes
```
Hero Name:      4rem (64px)
Hero Title:     2.5rem (40px)
Section Title:  3rem (48px)
Card Title:     1.5rem (24px)
Body Text:      1rem (16px)
Small Text:     0.875rem (14px)
```

### Font Weights
```
Light:    300
Regular:  400
Medium:   500
Semibold: 600
Bold:     700
Extrabold: 800
```

## 📏 Spacing

### Padding
```
Section:        6rem 0 (96px vertical)
Container:      0 2rem (32px horizontal)
Card:           2rem (32px all sides)
Button:         0.875rem 2rem (14px 32px)
```

### Margins
```
Section Header: 4rem bottom (64px)
Paragraph:      1.5rem bottom (24px)
Card:           2.5rem bottom (40px)
```

### Gaps
```
Grid:           2rem to 4rem (32px to 64px)
Flex:           1rem to 2rem (16px to 32px)
Icons:          0.5rem to 1rem (8px to 16px)
```

## 🎯 Interactive States

### Buttons
```
Normal:  Gradient background, white text
Hover:   Lift up, enhanced shadow
Active:  Scale down (0.98)
Focus:   Outline glow
```

### Links
```
Normal:  Secondary color
Hover:   Primary color, underline expand
Active:  Primary dark color
```

### Form Inputs
```
Normal:  Dark background, border
Focus:   Primary border, glow shadow
Error:   Red border
Success: Green border
```

### Cards
```
Normal:  Border, subtle shadow
Hover:   Primary border, lift, enhanced shadow
Active:  Scale down slightly
```

## 🌈 Visual Hierarchy

### Primary Elements (Most Attention)
- Hero name with gradient
- Section titles
- Call-to-action buttons
- Featured project badges

### Secondary Elements
- Hero title
- Card titles
- Navigation links
- Social media icons

### Tertiary Elements
- Body text
- Descriptions
- Labels
- Metadata

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  /* Single column layouts */
  /* Larger touch targets */
  /* Simplified animations */
}

/* Tablet */
@media (max-width: 968px) {
  /* Two column layouts */
  /* Adjusted spacing */
  /* Modified navigation */
}

/* Desktop */
@media (min-width: 969px) {
  /* Full layouts */
  /* All animations */
  /* Hover effects */
}
```

## 🎨 Design Principles

1. **Consistency**: Same spacing, colors, and patterns throughout
2. **Hierarchy**: Clear visual importance levels
3. **Contrast**: Dark background with bright accents
4. **Whitespace**: Generous spacing for readability
5. **Alignment**: Grid-based layout system
6. **Typography**: Clear, readable font hierarchy
7. **Color**: Limited palette with purpose
8. **Animation**: Subtle, purposeful motion
9. **Accessibility**: High contrast, focus states
10. **Responsiveness**: Mobile-first approach

---

This design creates a modern, professional impression while maintaining excellent usability and performance.
