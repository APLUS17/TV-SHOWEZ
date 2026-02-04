# Project: ECHO - "The Heavy Archive"
**Aesthetic:** Grit-Noir Industrial / Digital Brutalism
**Goal:** A high-end, immersive artist portfolio with a signature "3D Carousel" experience.

## 1. Core Concept: "The Cylinder"
Based on the reference (Mihir's 3D Wheel), the core interactive element is a 3D Cylinder of album art/visuals.
-   **Layout**: Items are arranged in a circle in 3D space (`rotateY` + `translateZ`).
-   **Interaction**: The user rotates this cylinder (drag or scroll) to browse releases.
-   **Focal Point**: The front-most item is the "Active" release.

## 2. Page Structure (Single Page)
**A. Hero / Carousel Section**
-   **Background**: Deep noise, subtle industrial texture.
-   **Center**: The 3D Carousel of Album Art.
-   **Overlay**:
    -   Artist Name / Title (Big, bold typography: "RAGE STATE").
    -   "Stream Now" Button (prominent, links to Apple Music).
    -   Navigation (Music, Visuals, Merch, Tour).

**B. Content Overlay**
-   As the user rotates, the "Details" (Tracklist, Date) fade in/out near the active item.

## 3. Technical Requirements
-   **HTML**: `div.carousel` containing `div.card` items.
-   **CSS**:
    -   `perspective: 2000px;` on container.
    -   `transform-style: preserve-3d;`
    -   `card { transform: rotateY(deg) translateZ(radius); }`
-   **GSAP**:
    -   `Draggable` proxy to control the rotation of the carousel.
    -   `InertiaPlugin` (if available, otherwise standard easing) for smooth spin.
    -   Snap to nearest item (optional but good for UX).

## 4. Specific Content
-   **Link**: `Stream Now` -> `https://music.apple.com/us/album/rage-on-no-rest-for-the-wicked/1685034281`
-   **Images**: Use existing `album_*.png` and `artist_*.jpg` placeholders.

## 5. Execution Steps
1.  **Scaffold**: Structure the `index.html` with the new Carousel container.
2.  **Style**: Implement the 3D CSS geometry.
3.  **Interact**: Write GSAP code to handle the rotation logic.
4.  **Polish**: Add the "Grit" (noise, fonts, scanlines).
