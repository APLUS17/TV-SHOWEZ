Below is the implementation plan for the redesign of the "ECHO" artist website.

# Project: ECHO - "The Digital Vault" Redesign
**Aesthetic:** Grit-Noir Industrial / Digital Brutalism / Cinematic Evidence Board
**Goal:** A high-end, immersive experience where the artist's work feels like "classified material" or "evidence" that the user discovers.

## 1. Design Concept & Philosophy
Instead of a standard "hero -> scroll -> footer" layout, we will build an **Spatial Digital Experience**.
- **The Space**: A constrained 3D viewport (like looking at a security monitor or a messy desk).
- **The Navigation**: No traditional navbar. A "Dock" of tools at the bottom.
- **The Core Interaction**: "Evidence Cards". Album covers and poles are scattered. The user can drag, click, and inspect them.
- **Cinematic Feel**: Heavy use of "glitch" reveals, "scanning" lines, and a dedicated "Focus Mode" when an item is selected.

## 2. ASCII Wireframe

```
+---------------------------------------------------------------+
|  ECHO TERMINAL v.2.0 [REC]                    [/// SIGNAL ///]|
+---------------------------------------------------------------+
|                                                               |
|   [ BACKGROUND: DYNAMIC NOISE & VAGUE FACTORY SILHOUETTE ]    |
|                                                               |
|            .---.                                              |
|           /     \  (Draggable Album Art: "RAGE")              |
|          |  IMG  |   [ Scattered Rotation ]                   |
|           \     /                                             |
|            '---'              +-------+                       |
|                               |       |                       |
|      +---------+              | PHOTO | (Artist Portrait)     |
|      |         |              |       |                       |
|      | TRACKS  |              +-------+                       |
|      |         |                                              |
|      +---------+                                              |
|                                                               |
|   (Cursor becomes a "Target" reticle)                         |
|                                                               |
|                                                               |
| [ INSPECT ] [ PLAY ] [ DATA LOGS ] [ BOOKING ]  (Tool Dock)   |
+---------------------------------------------------------------+
| SYSTEM: WAITING FOR INPUT...                        00:00:23  |
+---------------------------------------------------------------+
```

## 3. Key Features - "The Original Design"
1.  **Loader sequence**: A localized "Terminal Boot" text sequence that establishes the vibe before the visuals pop in.
2.  **Scatter Gallery**: The provided images (`artist_*.jpg`, `album_*.png`) will be placed arbitrarily on the screen using GSAP. They will float slightly (parallax).
3.  **Interactive Inspection**: Clicking an image triggers a "Inspect Mode" using GSAP FLIP. The image expands to center, background dims, and details (Tracklist/Bio) type out like a police report.
4.  **Audio Visualizer**: A simple canvas-based audio visualizer that reacts to "mouse movement" initially, representing the "static" of the void.

## 4. Technical Stack
- **HTML5**: Semantic structure.
- **CSS3**: Variables for "Industrial" colors (Void Black, Alert Red, Steel Grey).
- **GSAP**:
    - `Draggable`: To throw elements around.
    - `Flip`: For seamless transitions between "scattered" and "focused" states.
    - `TextPlugin`: For typewriter effects.

## 5. Execution Steps
1.  **Setup**: Create the `index.html` with the container structure for the "Vault".
2.  **Styles**: Define the `style.css` with the "Grit-Noir" tokens (scanlines, vignette, fonts).
3.  **Logic**: Build `main.js` to handle the random scattering position, the draggable interaction, and the focus state logic.
4.  **Polish**: Add the "Audio Logs" visualizer and sound effects (if available, or implied visuals).

## 6. User Confirmation
- Do you approve the "Digital Vault / Evidence Board" concept?
- Shall we proceed with building the core "Scatter View" first?
