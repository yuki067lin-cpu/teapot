---
name: Chahuli Brand Identity
colors:
  surface: '#fff8f4'
  surface-dim: '#e1d8d2'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2eb'
  surface-container: '#f5ece5'
  surface-container-high: '#f0e7df'
  surface-container-highest: '#eae1da'
  on-surface: '#1f1b17'
  on-surface-variant: '#434842'
  inverse-surface: '#34302b'
  inverse-on-surface: '#f8efe8'
  outline: '#747872'
  outline-variant: '#c3c8c0'
  surface-tint: '#516352'
  primary: '#18281a'
  on-primary: '#ffffff'
  primary-container: '#2d3e2f'
  on-primary-container: '#96a995'
  inverse-primary: '#b8ccb7'
  secondary: '#79573f'
  on-secondary: '#ffffff'
  secondary-container: '#ffd1b3'
  on-secondary-container: '#7a5840'
  tertiary: '#25241e'
  on-tertiary: '#ffffff'
  tertiary-container: '#3b3a33'
  on-tertiary-container: '#a6a49b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e8d3'
  primary-fixed-dim: '#b8ccb7'
  on-primary-fixed: '#0f1f12'
  on-primary-fixed-variant: '#3a4b3b'
  secondary-fixed: '#ffdcc6'
  secondary-fixed-dim: '#eabda0'
  on-secondary-fixed: '#2d1604'
  on-secondary-fixed-variant: '#5f402a'
  tertiary-fixed: '#e6e2d8'
  tertiary-fixed-dim: '#cac6bd'
  on-tertiary-fixed: '#1c1c16'
  on-tertiary-fixed-variant: '#484740'
  background: '#fff8f4'
  on-background: '#1f1b17'
  surface-variant: '#eae1da'
typography:
  display-lg:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin: 32px
---

## Brand & Style

The design system is anchored in the concept of "Rustic Refinement." It aims to evoke the sensory experience of a traditional tea house in Wufeng—the scent of roasted oolong, the grit of unglazed pottery, and the warmth of dark wood. The target audience includes both local families seeking comfort and tourists looking for an authentic, elevated cultural experience.

The visual style is **Tactile Minimalist**. It avoids the sterility of modern corporate design by incorporating subtle organic textures and motifs, while maintaining a clean, breathable layout that ensures easy navigation. The emotional response should be one of immediate calm, hospitality, and trust in artisanal quality.

## Colors

The palette is derived from the natural elements of the tea-making process. 
- **Deep Tea Green (Primary):** Used for primary actions, navigation headers, and significant brand moments. It represents the oxidized tea leaves.
- **Warm Woody Brown (Secondary):** Used for accents, secondary buttons, and structural lines, mimicking the architecture of the restaurant.
- **Soft Cream (Surface):** The primary background color. It is warmer than pure white, reducing eye strain and creating a "paper-like" feel.
- **Neutral (Typography):** A dark, warm charcoal rather than pure black, ensuring softer contrast against the cream background.

## Typography

The typographic hierarchy prioritizes readability and cultural resonance. 
- **Headlines:** Utilize a refined Serif to honor Traditional Chinese calligraphy strokes. Large display sizes should have generous top-spacing to let the characters breathe.
- **Body Text:** A clean Sans-serif ensures clarity for menu descriptions and operational information. 
- **Language Pairing:** When displaying Traditional Chinese alongside English, ensure the Serif font is used for both to maintain a unified "literary" aesthetic. Use high line-heights (1.6+) for body copy to prevent the dense strokes of Chinese characters from feeling cluttered.

## Layout & Spacing

This design system utilizes a **Fixed Grid** approach for desktop views to simulate the structured, intentional layout of a printed menu or a traditional interior. 
- **Grid:** A 12-column system with generous gutters (24px) to allow for white space.
- **Rhythm:** Vertical spacing should follow an 8px incremental scale. Use larger-than-standard padding for sections (80px–120px) to evoke a sense of luxury and unhurried time.
- **Margins:** Mobile layouts should maintain a minimum of 24px side margins to ensure content does not feel cramped against the edges of the device.

## Elevation & Depth

Elevation in this design system is conveyed through **Tonal Layers** and **Subtle Textures** rather than aggressive shadows.
- **Surface Strategy:** Use slightly darker shades of cream or very light beige to define "raised" areas like cards.
- **Shadows:** If shadows are necessary for functional clarity (e.g., modals), use extremely soft, diffused, and low-opacity shadows with a warm brown tint (`rgba(111, 78, 55, 0.08)`) instead of gray.
- **Texture:** Apply a very faint "washi paper" or "clay" grain overlay to the primary background to reinforce the rustic, tactile nature of the brand.

## Shapes

The shape language is **Soft and Organic**. 
- **Corners:** Use subtle rounding (4px-8px) to soften the edges of buttons and cards, mimicking the softened edges of well-worn wooden furniture or handmade pottery. 
- **Containers:** Avoid perfectly circular "pill" shapes for buttons unless they are small icon toggles; instead, use slightly rounded rectangles to maintain a sense of architectural stability.
- **Decorative Elements:** Incorporate "organic mask" shapes for images—using irregular, hand-drawn-style frames that resemble tea leaves or spilled water drops.

## Components

- **Buttons:** Primary buttons should be solid Deep Tea Green with Soft Cream text. Secondary buttons should use a Woody Brown outline with a slight inner tint.
- **Cards:** Use a "Paper" card style—no borders, a very subtle cream-step-down background, and a delicate tea leaf motif in the bottom corner for decorative flair.
- **Inputs:** Fields should have a bottom-border-only style or a very thin Woody Brown outline to feel less like a "form" and more like a guestbook.
- **Lists (Menu):** Use dotted leaders (line of dots) between dish names and prices to evoke traditional menu design. 
- **Motifs:** Integrate a "Pottery Stamp" component for badges (e.g., "Chef's Recommendation") that looks like a red or dark brown wax seal or ink stamp.
- **Chips/Tags:** Use rounded corners with a semi-transparent Deep Tea Green background for dietary labels (e.g., "Vegetarian").