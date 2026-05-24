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
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#525657'
  on-tertiary: '#ffffff'
  tertiary-container: '#6b6e70'
  on-tertiary-container: '#eff1f3'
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
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Manrope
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style
The design system is engineered for high-trust educational environments, prioritizing clarity, authority, and cognitive ease. The target audience includes students, researchers, and professionals seeking a focused learning experience without visual distraction. 

The aesthetic is **Modern Corporate** with a focus on **Precision**. It utilizes a structured, grid-based approach with generous white space to allow complex module content to breathe. The emotional response should be one of competence and reliability—reassuring the user that the platform is a serious tool for intellectual growth.

## Colors
The palette is rooted in "Professional Blue" (#2563eb), a color synonymous with trust and institutional stability. This primary color is used for key actions, progress indicators, and active states.

- **Primary**: Used for the most important interactive elements and brand accents.
- **Secondary (Deep Navy)**: Used for high-level headings and navigation backgrounds to provide a grounded, authoritative feel.
- **Tertiary (Ice Blue)**: A very light wash used for section backgrounds and subtle grouping.
- **Neutral**: A range of cool grays used for secondary text and borders to maintain a crisp, low-vibration environment.
- **Surface**: Pure white (#ffffff) is the standard for content containers to maximize legibility and "crispness."

## Typography
This design system employs a dual-typeface strategy to balance character with utility. **Manrope** is used for headlines to provide a modern, technical, and slightly more geometric personality that suggests "innovation." **Inter** is the workhorse for all body copy and UI labels, chosen for its exceptional legibility on mobile screens and neutral, systematic tone.

Headlines should use tighter letter-spacing to appear more cohesive, while labels (especially in all-caps) should have increased tracking for quick scanning. Line heights are intentionally generous to improve the reading experience during long learning sessions.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid** model. On mobile devices, a single-column fluid layout is used with 16px side margins. On tablet and desktop, content is housed within a 12-column grid with a maximum width of 1280px.

- **Vertical Rhythm**: Built on a 4px baseline grid. All components should use multiples of 8px (8, 16, 24, 32, 48) for padding and margins.
- **Module Hierarchy**: Learning modules should be separated by 32px (xl) spacing to clearly delineate between different topics.
- **Video Playback**: Video players should maintain a 16:9 aspect ratio and span the full width of the container on mobile to maximize the visual learning area.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Low-Contrast Outlines**. This design system avoids heavy shadows to maintain a "flat and crisp" academic feel.

- **Level 0 (Background)**: The main canvas uses the Tertiary color (#f8fafc).
- **Level 1 (Containers)**: Content cards and modules are pure white with a 1px border (#e2e8f0).
- **Level 2 (Interaction)**: Hover states or active cards may use a very soft, diffused ambient shadow (0px 4px 12px rgba(15, 23, 42, 0.05)) to suggest lift without breaking the clean aesthetic.
- **Overlays**: Modals and dropdowns use a crisp 1px border and a slightly more pronounced shadow to separate from the content layer.

## Shapes
The shape language is **Soft (0.25rem)**. This slight rounding removes the harshness of a strictly "brutalist" sharp edge while maintaining a disciplined, professional appearance. 

- **Standard Buttons & Inputs**: 0.25rem (4px) corner radius.
- **Content Cards**: 0.5rem (8px) corner radius.
- **Video Players**: 0.5rem (8px) corner radius to soften the focus on the media content.
- **Progress Bars**: Fully rounded (pill) to distinguish them as functional status indicators rather than structural containers.

## Components
- **Buttons**: Primary buttons are solid Professional Blue with white text. Secondary buttons are outlined with 1px borders. Use "label-md" for button text to ensure it feels UI-centric.
- **Module Cards**: Use a white background, 1px gray border, and 16px internal padding. Title should be "title-lg" in the Secondary color.
- **Input Fields**: Crisp 1px borders that turn Professional Blue on focus. Use a subtle Ice Blue background for the "disabled" state.
- **Progress Indicators**: Thin, horizontal bars at the top of module cards. Use the Primary color for completion and a 10% opacity version for the track.
- **Lists**: Lesson lists should use a 1px bottom border separator and chevron-right icons for navigation.
- **Video Player**: Custom controls should be minimal, using white icons on a semi-transparent dark overlay (backdrop-blur: 4px).
- **Chips**: Use for "Subject Tags" (e.g., "Mathematics"). Small font size, light gray background, and 4px radius.