# TV SHOWEZ - CINEMATIC STYLE REFACTOR

## Objective
Refactor the current TV SHOWEZ website to use the "Cinematic Style" design system while maintaining all artist identity, content, and branding.

## Design System

### Colors
- **Background**: #050505 (deep black)
- **Card Surface**: #111111 (elevated black)
- **Text Primary**: #FFFFFF
- **Text Secondary**: #999999
- **Accent Gradient**: linear-gradient(to right, #06B6D4, #EC4899) (cyan to pink)
- **Purple Glow**: #7C3AED (for special sections)

### Typography
- **Font Family**: 'Aspekta' (weights: 300, 500, 700, 900)
- **Hero Headings**: 12vw size, weight 900, tracking-tighter
- **Section Headers**: 10vw size, weight 900
- **Body Text**: 1.125rem, weight 300
- **All headings**: UPPERCASE for cinematic feel

### Effects
- **Perspective**: 2000px for 3D depth
- **Backdrop Blur**: 8px for glassmorphism
- **Borders**: 1px solid rgba(255,255,255,0.1)
- **Button Hover**: scale(1.02)
- **Image Hover**: grayscale(100%) → grayscale(0%)

## New Layout Structure

### 1. Sticky Navigation
- **Position**: Fixed top-0
- **Special Effect**: mix-blend-difference (entire nav)
- **Elements**:
  - Logo: "TV SHOWEZ" (left)
  - Nav Links: Tracks, Visuals, Merch, Live (center, hidden mobile)
  - CTA Button: "Experience Now" with gradient (right)
  - Red pulsing dot next to logo for "live" status

### 2. 3D Rolodex Hero
- **Height**: 100vh
- **Background**: Massive "TV SHOWEZ" text (white, opacity 0.3)
- **Foreground**: 3D Cube (50vh x 50vh)
  - transform-style: preserve-3d
  - perspective: 2000px
- **Cube Faces** (4 sides):
  - Front: rotateX(0deg) translateZ(30vh) - STVRSTRUCK
  - Bottom: rotateX(-90deg) translateZ(30vh) - SUPERNOVA
  - Back: rotateX(-180deg) translateZ(30vh) - BARNBURNER!
  - Top: rotateX(90deg) translateZ(30vh) - FIESTA!
- **Animation**: Infinite rotation on X-axis
- **Typography**: Centered uppercase title on each face (tracking 0.2em)

### 3. Case Studies Grid (Releases/Visuals)
- **Container**: max-width 90rem
- **Header**: "THE LATEST DROP" (10vw, tracking-tighter)
- **Layout**:
  - Featured release: Full width, aspect-video
  - macOS traffic lights (red, yellow, green dots)
  - Sub-releases: 2-column grid, aspect-4/3
- **Image Effects**:
  - Default: grayscale(1)
  - Hover: grayscale(0), scale(1.02)
- **Borders**: 1px solid rgba(255,255,255,0.1)

### 4. Visual Gallery (Bento Style)
- **Featured**: Artist portrait (span 2 columns, aspect 16/9)
- **Grid**: Album art as video thumbnails
- **Overlay**: Glassmorphism with play icon
- **Glow**: Purple (#7C3AED) on hover

### 5. About Section
- **Style**: Glassmorphism card
- **Typography**: Large body text (1.125rem, weight 300)
- **Background**: #111111 with backdrop-blur

### 6. Newsletter/CTA
- **Background**: Dark purple gradient glow
- **Input**: Glassmorphism style
- **Button**: Cyan-pink gradient

### 7. Footer
- **Scale**: Massive editorial typography
- **Layout**: Social links with minimal borders
- **Background**: #050505

## Technical Implementation

### HTML Changes
1. Add Aspekta font via Google Fonts
2. Restructure hero to use 3D cube markup
3. Add traffic light window controls to featured release
4. Implement glassmorphism overlays
5. Add mix-blend-difference to navigation

### CSS Changes
1. Complete color system overhaul (#050505 base)
2. Replace Bebas Neue with Aspekta
3. Implement 3D cube transformations
4. Add glassmorphism effects (backdrop-blur)
5. Update all typography to uppercase
6. Remove carousel, implement cube rotation
7. Add perspective: 2000px to containers

### JavaScript Changes
1. Replace carousel logic with 3D cube rotation
2. Add smooth scroll with background text parallax
3. Implement image grayscale toggle on scroll
4. Add glassmorphism state management

## Content Mapping
- **Hero Cube Faces**: 4 album covers (STVRSTRUCK, SUPERNOVA, BARNBURNER!, FIESTA!)
- **Featured Release**: CUT the SCENE! (full width)
- **Grid Releases**: All 5 singles
- **Visuals Gallery**: Artist portrait + album art
- **About**: Existing copy ("TV SHOWEZ isn't just music...")
- **CTAs**: "Experience Now" (Apple Music link)

## Execution Order
1. Create new index-cinematic.html
2. Create new style-cinematic.css
3. Create new main-cinematic.js
4. Test 3D cube rotation
5. Verify glassmorphism effects
6. Check mix-blend-difference navigation
7. Responsive breakpoints
8. Replace original files once validated
