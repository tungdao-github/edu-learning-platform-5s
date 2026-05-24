---
name: Academic Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#46566c'
  on-tertiary: '#ffffff'
  tertiary-container: '#5e6e85'
  on-tertiary-container: '#e9f0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  editorial-body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-standard:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  meta-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1280px
  content-max-reading: 720px
  gutter-desktop: 32px
  gutter-mobile: 16px
  section-gap: 80px
---

## Brand & Style
The design system embodies a "Modern Academic" aesthetic, blending the rigor of institutional research with the accessibility of modern digital publishing. It targets an audience of professionals, researchers, and informed readers who value clarity, data integrity, and high-quality editorial content.

The visual style is rooted in **Modern Corporate** principles: it is systematic, reliable, and meticulously structured. It utilizes a restrained color palette and generous whitespace to ensure the content remains the primary focus. The UI evokes a sense of quiet authority, using precise alignment and subtle depth to guide the user through complex information without visual fatigue.

## Colors
The palette is anchored by a vibrant yet professional primary blue, used purposefully for interactive elements and brand accents. 

- **Primary (#2563eb):** Reserved for primary actions, links, and active states.
- **Secondary (#0f172a):** A deep navy used for headlines and high-contrast text to ensure maximum legibility.
- **Neutral/Surface (#f8fafc):** A cool-toned off-white used for backgrounds to reduce eye strain compared to pure white.
- **Muted Surface (#f1f5f9):** A slightly darker neutral used for "surface containers" such as category tags, author cards, and metadata backgrounds.
- **Border/Divider (#e2e8f0):** Low-contrast gray for structural separation.

## Typography
The typography system uses **Inter** exclusively to maintain a functional, systematic appearance. 

For long-form editorial content, the `editorial-body` token is optimized for sustained reading, featuring a larger 18px size and a generous 1.6 line-height. Headlines utilize tighter tracking (letter-spacing) and heavier weights to provide clear hierarchy against the body text. Meta-information and category labels use a combination of smaller scales and uppercase transformations to differentiate them from the narrative flow.

## Layout & Spacing
The design system employs a **Fixed Grid** philosophy for desktop screens to ensure a controlled reading experience. 

- **Reading Width:** Long-form article content is constrained to a `content-max-reading` width of 720px, preventing line lengths from becoming too long for the eye to track comfortably.
- **Vertical Rhythm:** A consistent 8px-based scale is used. Editorial sections are separated by a `section-gap` of 80px to provide visual breathing room.
- **Responsive Behavior:** On mobile, margins reduce to 16px, and the layout collapses to a single column. Multi-column layouts for news feeds (e.g., 3-column cards) reflow to 2 columns on tablets and 1 column on mobile.

## Elevation & Depth
Depth is achieved primarily through **Tonal Layers** rather than heavy shadows.

- **Level 0 (Background):** The neutral canvas (#f8fafc).
- **Level 1 (Containers):** Cards and featured sections use a white (#ffffff) background with a very subtle, diffused shadow (0px 4px 20px rgba(0,0,0,0.04)) and a 1px border (#e2e8f0).
- **In-set Surfaces:** Category tags and author cards are "recessed" using a muted surface (#f1f5f9) without shadows, creating a distinct visual grouping for metadata.

## Shapes
The shape language is disciplined and consistent. All interactive elements, containers, and cards use the `rounded-lg` (8px) corner radius. This provides a modern, approachable feel while maintaining the structural integrity of the grid. Interactive components like text inputs and category tags also follow this 8px standard.

## Components
- **Editorial Cards:** Featured news items use a white background, 8px rounded corners, and a 1px border. Headlines should be `headline-md`.
- **Category Tags:** Small, non-pill shapes using `label-caps` typography. They utilize the muted surface (#f1f5f9) and #64748b text for a subtle, secondary appearance.
- **Primary Buttons:** Solid #2563eb background with white text, 8px roundedness, and `body-standard` bold typography.
- **Author Cards:** Placed at the end of articles, these use a full-width muted surface (#f1f5f9) with 8px corners to frame the author's biography and avatar.
- **Input Fields:** Clean 1px borders (#e2e8f0) that transition to #2563eb on focus. 
- **Dividers:** Minimal 1px horizontal rules using #e2e8f0, used to separate sections of content without adding visual bulk.