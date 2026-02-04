# TV SHOWEZ - Premium Artist Portfolio Redesign
**Aesthetic:** Awwwards-Level / Premium Music Artist / High-Fashion Streetwear
**Goal:** Create a world-class music artist portfolio that converts visitors into fans and followers.

## Copy Strategy (Copywriting Skill Applied)

### Principles Applied
- **Write to one person**: Speak directly to the music fan, not at crowds
- **Benefits first**: "Experience the sound" not "Listen to tracks"
- **Clear beats clever**: Direct, powerful language over clever wordplay
- **Every word earns its place**: No filler, all impact

### Headlines & CTAs
- **Hero**: "TV SHOWEZ" (Large, bold, unapologetic)
- **Subheadline**: "Where Rage Meets Rhythm" (emotion + promise)
- **Primary CTA**: "Experience Now" (not "Listen" - it's about the feeling)
- **Secondary CTA**: "Join the Movement" (community over "Subscribe")

### Navigation Copy
- **Music** → "Tracks" (more authentic)
- **Video** → "Visuals" (artistic feel)
- **Merch** → "Wear the Sound" (benefit-driven)
- **Tour** → "Catch Me Live" (personal, direct)

### Section Headlines
- Singles & EPs Header: "The Latest Drop"
- About: "The Sound Behind the Name"
- Connect: "Stay in the Loop"

## Design Elements

### Entry Animation (From Reference Site)
1. **Hero Title Animation**:
   - Each letter starts at `opacity: 0.001` and `translateX(50px)`
   - Stagger animation (0.05s delay per letter)
   - GSAP timeline for orchestration

2. **3D Image Carousel**:
   - Similar to reference but with 5 singles + repeated images
   - Continuous rotation on load
   - Drag interaction enabled

### Color Palette
- **Primary Background**: `#0a0a0a` (Deeper black)
- **Accent Red**: `#FF0033` (Hot, energetic)
- **Text White**: `#FFFFFF`
- **Secondary Gray**: `#1a1a1a`

### Typography
- **Headers**: "Bebas Neue" or "Oswald" (bold, impactful)
- **Body**: "Inter" (clean, modern)
- **Accent**: "Space Mono" (tech edge)

## Page Sections

### 1. Hero Section
- Full-screen experience
- TV SHOWEZ in massive typography (character-by-character entry animation)
- Tagline: "Where Rage Meets Rhythm"
- 3D rotating image carousel (5 singles from uploaded image)
- Two CTAs: "Experience Now" + "Join the Movement"

### 2. Latest Releases (Horizontal Scroll)
- **Title**: "THE LATEST DROP"
- 5 albums from uploaded image as cards
- Horizontal scroll with smooth snap
- Hover effects: lift + glow
- Each card shows:
  - Album art
  - Title
  - Year
  - "Stream Now" button

### 3. About Snippet
- **Title**: "The Sound Behind the Name"
- 2-3 sentences max (copywriter approved)
- "TV SHOWEZ isn't just music—it's a movement. Raw emotion meets unfiltered sound. No compromise, just rage and rhythm forged into something you've never heard before."

### 4. Visual Grid
- **Title**: "VISUALS"
- 2x2 grid of music video thumbnails
- Play icon overlay on hover

### 5. Footer
- Social links (Spotify, Apple Music, Instagram, YouTube)
- Newsletter: "Stay in the Loop" with email input
- Copyright

## Technical Stack
- HTML5 + CSS3 + Vanilla JavaScript
- GSAP for animations (entry + scroll)
- ScrollTrigger for scroll-based effects
- No frameworks (pure performance)

## Execution Steps

1. **Reset files**: Delete current HTML, CSS, JS
2. **Create HTML structure**: Semantic, SEO-optimized
3. **Build CSS**: Design system first, then components
4. **Implement GSAP animations**:
   - Entry animation for hero text
   - 3D carousel for images
   - Horizontal scroll for albums
5. **Add interactivity**: Hover effects, magnetic buttons
6. **Optimize performance**: Lazy loading, smooth scrolling
7. **Mobile responsive**: Touch-friendly, swipe gestures

## Five Albums/Singles to Feature
Based on uploaded image:
1. STVRSTRUCK - EP (blue/purple glow)
2. SUPERNOVA - Single (vibrant blue)
3. BARNBURNER! - Single (dark industrial)
4. FIESTA! (feat. RILOXD) - Single (yellow/orange)
5. CUT the SCENE! (feat. RILOXD) - Single (fire/explosion)
