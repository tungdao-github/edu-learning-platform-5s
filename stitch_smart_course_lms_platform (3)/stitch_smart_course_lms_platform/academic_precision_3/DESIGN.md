---
name: Academic Precision
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#784b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#996100'
  on-tertiary-container: '#ffeedd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin-mobile: 16px
  container-max: 1280px
---

## Brand & Style

The design system is anchored in the concept of "Academic Precision"—a blend of institutional trust and modern technological agility. It is designed for learners who seek a focused, high-performance environment that removes cognitive load and prioritizes content absorption.

The visual style is **Corporate Modern with Minimalist influences**. It leverages generous whitespace to create a "breathable" learning atmosphere, avoiding the clutter often found in traditional academic portals. The aesthetic response should be one of calm confidence, reliability, and progressive intelligence. Every interface element exists to support the hierarchy of information, ensuring that technical and academic content remains the hero.

## Colors

The palette is led by **Indigo Blue (#2563EB)**, a color chosen for its association with intelligence and stability. It serves as the primary driver for navigation, key interactions, and brand presence. 

**Teal (#0D9488)** acts as the secondary accent, providing a refreshing, calm alternative for success states and secondary actions. **Vibrant Orange (#F59E0B)** is reserved strictly for high-priority Call-to-Actions (CTAs) and progress indicators to motivate the learner. The background utilizes a subtle **Slate Gray (#F8FAFC)** to reduce eye strain compared to pure white, while keeping the interface feeling crisp and professional.

## Typography

This design system utilizes **Inter** as its primary typeface due to its exceptional legibility and neutral, systematic character. It excels in both large headlines and dense body copy typical of course materials. To emphasize the "Tech" in EdTech, **JetBrains Mono** is introduced for labels, metadata, and code snippets, providing a precise, technical secondary voice.

Hierarchy is established through tight control of weights (Regular 400, Semi-bold 600, Bold 700). Leading (line-height) is slightly increased for body text to improve readability during long-form study sessions.

## Layout & Spacing

The system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. A strict 8px spatial scale (based on a 4px increment) ensures mathematical harmony between all elements. 

- **Desktop:** 24px gutters with 32px side margins. Max container width is capped at 1280px to prevent line lengths from becoming too long for comfortable reading.
- **Mobile:** 16px side margins and 16px gutters to maximize screen real estate.
- **Vertical Spacing:** Generous padding (lg or xl) is used between sections to maintain a high-end, uncluttered feel.

## Elevation & Depth

Visual hierarchy is achieved through a **Tonal Layering** approach combined with **Ambient Shadows**. 

1.  **Level 0 (Base):** The main background color (#F8FAFC).
2.  **Level 1 (Cards/Containers):** Pure white (#FFFFFF) surfaces with a very soft, diffused shadow (0px 4px 20px rgba(0,0,0,0.05)).
3.  **Level 2 (Overlays/Dropdowns):** Pure white with a more pronounced shadow (0px 10px 30px rgba(0,0,0,0.1)) to indicate temporary interaction.

Outlines are used sparingly—primarily 1px solid borders in a light gray (#E2E8F0) to define structural boundaries on Level 1 elements without adding visual noise.

## Shapes

The design system uses a **Rounded** shape language to soften the "institutional" feel and make the platform more approachable. 

The standard border radius is 8px (0.5rem), which applies to buttons, input fields, and small components. Large containers and course cards utilize 16px (1rem) to create a more distinct, premium appearance. Interactive elements never use sharp corners, maintaining the "friendly yet professional" narrative throughout.

## Components

### Buttons
- **Primary:** Solid Indigo (#2563EB) with white text. High-contrast, 8px radius.
- **Secondary:** Outlined Indigo or Solid Teal for secondary positive actions.
- **CTA:** Solid Orange (#F59E0B) reserved for "Join Course" or "Submit Exam."

### Input Fields
- Use a soft gray background or white with a 1px border. On focus, the border transitions to Primary Indigo with a subtle 3px outer glow (ring).

### Cards
- Course cards are the primary vessel of information. They feature a Level 1 elevation, 16px radius, and clear internal padding (24px). Images should have a top-only 16px radius to sit flush with the card container.

### Chips & Badges
- Used for course categories or difficulty levels. These use "soft" coloring (e.g., a light teal background with dark teal text) to provide distinction without competing with primary buttons.

### Progress Bars
- Slim, 8px height with a rounded track. Use Teal for "in-progress" and Orange for "urgent/limited time" modules.

### Learning Sidebar
- A fixed-position navigation element using a subtle Level 0.5 (very light gray) to separate the course curriculum from the primary content area.