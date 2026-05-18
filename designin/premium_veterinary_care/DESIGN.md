---
name: Premium Veterinary Care
colors:
  surface: '#fef8f5'
  surface-dim: '#ded9d6'
  surface-bright: '#fef8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2ef'
  surface-container: '#f2ede9'
  surface-container-high: '#ede7e4'
  surface-container-highest: '#e7e1de'
  on-surface: '#1d1b19'
  on-surface-variant: '#434840'
  inverse-surface: '#32302e'
  inverse-on-surface: '#f5f0ec'
  outline: '#73796f'
  outline-variant: '#c3c8bd'
  surface-tint: '#496640'
  primary: '#334f2b'
  on-primary: '#ffffff'
  primary-container: '#4a6741'
  on-primary-container: '#c2e4b4'
  inverse-primary: '#afd0a1'
  secondary: '#924b26'
  on-secondary: '#ffffff'
  secondary-container: '#fea276'
  on-secondary-container: '#783613'
  tertiary: '#3b4c3a'
  on-tertiary: '#ffffff'
  tertiary-container: '#536451'
  on-tertiary-container: '#cce0c8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#caecbc'
  primary-fixed-dim: '#afd0a1'
  on-primary-fixed: '#062104'
  on-primary-fixed-variant: '#324e2a'
  secondary-fixed: '#ffdbcc'
  secondary-fixed-dim: '#ffb694'
  on-secondary-fixed: '#351000'
  on-secondary-fixed-variant: '#753411'
  tertiary-fixed: '#d4e8cf'
  tertiary-fixed-dim: '#b9ccb4'
  on-tertiary-fixed: '#101f10'
  on-tertiary-fixed-variant: '#3a4b39'
  background: '#fef8f5'
  on-background: '#1d1b19'
  surface-variant: '#e7e1de'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The design system is rooted in the philosophy of "Nurturing Excellence." It aims to evoke a deep sense of calm, professional reliability, and warmth, distancing itself from the sterile, clinical feel of traditional veterinary practices. The aesthetic is editorial and premium, utilizing generous whitespace and organic elements to create an atmosphere of comfort for pet owners.

The visual style blends **Minimalism** with **Tactile** influences. It relies on high-quality typography and soft, physical metaphors—such as rounded corners and subtle shadows—to communicate care. Design elements like botanical line illustrations and organic "blob" shapes in muted tones add a layer of natural sophistication, ensuring the UI feels human and approachable.

**Photography Direction:**
Images must feature warm, natural, golden-hour lighting. Focus on candid, emotional moments between pets and owners or veterinarians. Avoid high-contrast, clinical studio shots.

## Colors

The palette is inspired by natural materials and earth tones. 

- **Primary Brand (Deep Sage):** Used for primary actions, headings, and branding elements to signify growth and health.
- **Accent (Soft Terracotta):** Reserved specifically for high-priority Calls to Action (CTAs) and important focus states. It provides a warm contrast without feeling aggressive.
- **Backgrounds:** The primary interface sits on a warm off-white (#FAF7F2), with linen beige (#E8E0D5) used to define distinct sections or surface areas.
- **Decorative:** A muted sage (#A8BBA4) is used at 15-20% opacity for organic background shapes and botanical line art.
- **Typography:** Warm charcoal (#2C2A28) provides high legibility while maintaining the "soft" feel of the system, avoiding the harshness of pure black.

## Typography

The typography strategy creates an editorial hierarchy. **Playfair Display** is the voice of the brand, used for headlines to convey tradition and elegance. Use its *Italic* variant for emphasis or sub-headlines to add a personal, sophisticated touch.

**DM Sans** handles all functional UI and body text. Its low-contrast, geometric shapes ensure clarity across all device sizes. For body text, a generous 1.6 line height is maintained to maximize readability and reinforce the "airy" feel of the layout. 

Use `label-md` for small metadata, captions, or eyebrow headlines, utilizing medium weight and slight tracking for a modern, clean look.

## Layout & Spacing

This design system uses a **fixed-center grid** for desktop (12 columns) and a **fluid grid** for mobile (4 columns). 

- **Generous Whitespace:** Section vertical spacing is intentionally large (120px) to allow the content to breathe and maintain a premium feel.
- **Rhythm:** An 8px base unit drives all internal padding and component spacing.
- **Margins:** Desktop margins are wide (64px) to frame the content like an editorial magazine.
- **Safe Areas:** On mobile, margins reduce to 20px, but vertical rhythm remains spacious to prevent the UI from feeling cramped.

## Elevation & Depth

Visual hierarchy is primarily achieved through **Tonal Layering** and **Ambient Shadows**.

1.  **Low Elevation (Surface):** Most content sits on the Primary Background (#FAF7F2).
2.  **Raised Level (Cards):** Components like service cards or testimonials use a Pure White (#FFFFFF) background with a very soft, diffused shadow (Blur: 30px, Opacity: 4%, Color: #2C2A28).
3.  **Interactive Depth:** On hover, cards should exhibit a "subtle lift"—a slight upward translation (4px) and a deepening of the shadow opacity (to 8%).
4.  **Glassmorphism:** The Navigation bar uses a background blur (12px) with a semi-transparent Pure White (80% opacity) fill when scrolling to maintain context of the content underneath.

## Shapes

The shape language is organic and soft. 

- **Cards & Containers:** A consistent 24px radius is applied to all cards to create a friendly, approachable container.
- **Buttons:** All buttons must be fully rounded (pill-shaped) to reinforce the welcoming nature of the brand.
- **Form Inputs:** Use a softer 12px radius to balance functionality with the overall organic aesthetic.
- **Decorative Blobs:** Use non-geometric, hand-drawn vector blobs in the background. These should never have hard edges or borders.

## Components

**Buttons**
- **Primary CTA:** Soft Terracotta (#C4724A) background, White text. Pill-shaped.
- **Secondary:** Deep Sage (#4A6741) outline (1.5px), Deep Sage text.
- **Interaction:** Subtle scale down (0.98) on click/active state.

**Cards**
- Background: Pure White (#FFFFFF).
- Radius: 24px.
- Padding: 32px or 40px for larger displays.
- Content should be center or left-aligned with ample breathing room.

**Forms**
- **Floating Labels:** Labels transition from inside the input to above the border on focus.
- **Focus State:** 2px border in Soft Terracotta (#C4724A).
- **Background:** #FFFFFF or the secondary surface color depending on context.

**Navigation**
- **Initial:** Transparent over the hero section, with text in Warm Charcoal.
- **Scrolled:** Frosted glass effect (Backdrop-filter: blur) with a subtle bottom border in Linen Beige.

**Specialized UI**
- **WhatsApp Button:** A floating action button (FAB) in a vibrant, recognizable Green (#25D366), positioned in the bottom-right.
- **Scroll Progress:** A 4px thin bar at the top of the viewport in Deep Sage (#4A6741) that fills as the user scrolls.
- **Dividers:** Use thin (1px) lines in Linen Beige (#E8E0D5), occasionally punctuated by a small botanical line icon.