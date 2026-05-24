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
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fc'
  on-secondary-container: '#57657a'
  tertiary: '#4d556b'
  on-tertiary: '#ffffff'
  tertiary-container: '#656d84'
  on-tertiary-container: '#eef0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d5e3fc'
  secondary-fixed-dim: '#b9c7df'
  on-secondary-fixed: '#0d1c2e'
  on-secondary-fixed-variant: '#3a485b'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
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
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style

This design system is engineered for high-stakes institutional environments where clarity, trust, and efficiency are paramount. The brand personality is authoritative yet accessible, stripping away decorative excess to focus on the integrity of information. 

The aesthetic follows a **Modern Corporate** direction with leanings toward **Minimalism**. It prioritizes a high ratio of whitespace to reduce cognitive load during complex administrative tasks. The emotional response should be one of calm confidence—reassuring the user that their data is handled with meticulous care and professional rigor.

## Colors

The palette is anchored by a deep, reliable primary blue, signifying institutional stability. 

- **Primary (#2563eb):** Used for primary actions, active states, and progress indicators.
- **Secondary (#475569):** Reserved for supporting UI elements, icons, and secondary text to maintain hierarchy without competing with primary calls to action.
- **Neutral/Surface (#f8fafc):** A cool-toned light grey palette provides a clean foundation, distinguishing different content areas without the harshness of pure white.
- **Semantic Colors:** Success (Green), Warning (Amber), and Error (Red) must be used sparingly and always accompanied by clear iconography to ensure accessibility in enrollment workflows.

## Typography

The typographic system utilizes a dual-sans approach to balance modern aesthetics with functional utility.

1. **Headlines (Manrope):** Chosen for its geometric balance and professional warmth. It establishes a clear hierarchy for section headers and page titles.
2. **Body (Inter):** A highly legible, systematic typeface optimized for screen readability. This is the workhorse for all form labels, descriptions, and long-form data.
3. **Labels & Data (JetBrains Mono):** Used for technical metadata, status tags, and tabular data. The monospaced nature ensures that numerical values in enrollment tables align perfectly, facilitating quick scanning and comparison.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy for desktop to maintain alignment and a **Fluid Grid** for mobile devices.

- **Grid System:** A 12-column grid is used for desktop (1280px max-width). In enrollment forms, content should ideally be constrained to 6 or 8 columns to prevent excessive line lengths and improve focus.
- **Rhythm:** An 8px linear scale (with a 4px step for tight components) dictates all padding and margins. 
- **Form Layout:** Multi-step forms should utilize a vertical stepper on the left (desktop) or a horizontal progress bar (mobile). Fields must be stacked vertically in a single column to ensure a clear path to completion.

## Elevation & Depth

To maintain "Academic Precision," depth is communicated through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

- **Level 0 (Background):** The neutral surface (#f8fafc).
- **Level 1 (Cards/Containers):** Pure white (#ffffff) with a subtle 1px border (#e2e8f0). No shadow.
- **Level 2 (Dropdowns/Modals):** Pure white with a 1px border and an ultra-soft, low-opacity ambient shadow (0px 4px 20px rgba(0,0,0,0.05)) to suggest temporary overlay.
- **Interactive States:** Hovering over a clickable card or table row should result in a slight background tint change (to #f1f5f9) rather than a lift effect.

## Shapes

The shape language is **Soft (Level 1)**. This subtle rounding (4px - 12px) provides a contemporary feel while remaining disciplined and professional. 

- **Inputs & Buttons:** 4px (0.25rem) radius to maintain a crisp, functional appearance.
- **Cards & Sections:** 8px (0.5rem) radius for structural containment.
- **Status Badges:** 12px (0.75rem) or fully rounded pill-shapes to distinguish them from interactive buttons.

## Components

### Multi-Step Progress Indicators
Progress should be indicated via a "Step-and-Label" component. Completed steps show a primary blue checkmark; the active step features a primary blue border and bold text; future steps are rendered in secondary grey.

### Data Tables
Tables must use the `label_font` (JetBrains Mono) for numerical data. Header rows are anchored with a subtle grey background. Row height is generous (min 48px) to prevent visual crowding. Use "Zebra Striping" only for tables exceeding 10 rows.

### Input Fields
Inputs use a 1px border (#cbd5e1). Upon focus, the border transitions to Primary Blue (#2563eb) with a 2px outer glow of the same color at 20% opacity. Labels are always visible (no floating labels) to ensure context is never lost.

### Buttons
- **Primary:** Solid Primary Blue with white text. High contrast.
- **Secondary:** Transparent background with Primary Blue border and text.
- **Tertiary:** Text-only for destructive or low-priority actions (e.g., "Cancel").

### Enrollment Cards
Summary cards used in the enrollment process should use a "pinned" style with a 4px Primary Blue left-border accent to denote importance or active status.