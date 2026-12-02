# Tempest Digital

## Project Overview

This is a React-based web application developed by Christian Gutierrex - CrixiumDigital. The application is built using modern front-end technologies including React 19, Vite, and TailwindCSS.

## Folder Structure

The delivery includes two main folders:

1. **`source-code/`** - Complete source code for the project
2. **`build/`** - Production-ready build (the compiled application)

## Getting Started with the Source Code

### Prerequisites

- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher recommended)

### Installation

1. Navigate to the source code directory

   ```
   cd source-code
   ```

2. Install the dependencies

   ```
   npm install
   ```

3. Start the development server
   ```
   npm run dev
   ```
   This will start the application in development mode, typically at http://localhost:5173

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production to the `dist` folder
- `npm run preview` - Serves the production build locally for preview

## Deploying the Build Version

The `build/` folder contains a production-ready version of the application. You can deploy this directly to any static web hosting service:

1. Upload all contents of the `build/` folder to your web hosting server
2. Ensure your server is configured to serve a Single Page Application (may require a simple redirect rule)

## Making Changes

Guide to Editing Content in React
If you're familiar with HTML but new to React, here's what you need to know:

1- Component-Based Structure:

React organizes UI into components (similar to reusable HTML sections)
Each component is typically in its own .jsx file in the src/components/ directory

2- How to Edit Text Content:

- Look for text directly in JSX (similar to HTML but inside JavaScript):

<h1>This text can be edited directly</h1>

- Or in variables/constants near the top of component files:

const pageTitle = "About Us"; // Edit this text

function AboutPage() {
return <h1>{pageTitle}</h1>;
}

3- Images:

Static images are in `src/assets/`
To change an image, replace the file (keeping the same name) or update the import path in the component.

4- After Making Changes:

Save the file (the browser will automatically refresh in dev mode)
Run npm run build to create a new production version

### Content Changes

Most text and image content can be found in the source code, in the following locations:

- `src/components/` - UI components
- `src/assets/` - Images, icons, and other static assets
- `public/` - Bubbles animation

### Style Changes

The project uses TailwindCSS for styling:

- Global styles can be found in `src/index.css` and `src/App.css`
- Component-specific styles are applied using Tailwind classes in the component files except for complex animations or styles foun in in `src/index.css` and `src/App.css`.

## Technical-art portfolio

The main navigation now prioritizes Visual Scripting, Real-Time VFX & Materials,
3D Assets, and Interactive Web Animations on desktop and mobile. Existing
`#game-programming`, `#3d-art`, and `#web-design` links remain valid;
`#real-time-vfx` and the legacy `#video-editing` link both lead to the original
rocket-and-bubble section, now titled Real-Time VFX Particle Systems & Materials.
There is no additional overview block interrupting the ocean background.
The section uses the original software icon layers from Figma alongside the existing
Photoshop and After Effects bubbles. Procreate's unmodified app icon comes from
[its official website](https://procreate.com/brand-use), surrounded by the existing
bubble artwork; software marks identify tools, not endorsements.
View opens an ocean-styled overview popup with links to the demo reel, Sonic
showcase, 3D work, and the existing video-editing collection. Update the overview
in `src/components/video_editing/VfxOverviewModal.jsx` and replace footage in
`src/components/video_editing/VideoProjectsCarousel.jsx` when it is available.
Graphic design remains available at its existing `#graphic-design` URL.

The page has a dark ocean background behind the section images, so partially
transparent image edges do not reveal white seams.
Page and popup scrollbars use teal thumbs on dark ocean-blue tracks, with
system scrollbar colors preserved in forced-colors mode.
The lower page uses Figma's continuous waterfall-to-ocean source illustration
as one shared background, not separately cropped slices. At large desktop widths,
section heights scale together with the artwork's 1359:4047 aspect ratio.
The waterfall labels now read TECH Artist / VFX Artist; the footer keeps
"Cool down with TEMPEST", adds the technical-art focus, and links to GitHub
instead of Fiverr. The hero reads WATER with Figma's spaced lettering.
Interactive Web Animations uses silhouette-following emissive icon glows:
the telescope has staggered star twinkles and the rocket floats above a tapered,
flickering exhaust. Both icons are keyboard-operable project buttons and respect
reduced-motion preferences. Carousel View buttons keep their minimum height
even when a project title wraps.
Hover or keyboard focus intensifies both icon auras. The Sonic showcase uses
translucent blue glass, a lightly blurred ocean backdrop, and glowing tinted
Problem / Action / Result panels based on the Figma window styling.

The Sonic showcase (`#sonic-fan-game`) uses the existing two gameplay videos,
local thumbnails, and a Problem / Action / Result summary. Update the summary
in `src/components/game_programming/VideosModal.jsx` with specific verified
implementation details and outcomes as the case study develops. It deliberately
omits Play Game, View Source, and the Blueprint viewer until deliverables exist.
Do not publish third-party game assets as original work or include them in a
download/source repository without appropriate redistribution permission.

## Featured NYU Workshop

The hero's **Featured Event: Accessibility at NYU Game Center** link opens
the workshop in a popup without adding a section to the ocean background.
The shareable `#eforeveryone` URL opens the popup directly for application
reviewers. Its translucent blue panel, cyan glow, and blurred backdrop follow
the Figma About Me popup styling, reusing Orbitron, League Spartan, Rajdhani,
and Inter fonts.

The native modal dialog keeps keyboard focus inside, makes the background
non-interactive, and closes with Escape, the close button, or a backdrop
click. Background animations pause while it is open. Closing restores focus,
page scrolling, and the previous URL; browser Back and Forward also control
the popup.

`src/components/FeaturedEvent.jsx` presents the completed November 30 workshop
as a photo-led case study with approximately 25 attendees, the "Who Is Where?"
Unity demonstration, peer playtesting, and a reflection on adaptive-controller
connectivity and future hardware testing. It identifies NYU Game Design Days
and the Microsoft Experience Center NYC venue separately. An expandable demo
breakdown covers shared settings, visual cues, captions, remapping, and reduced
motion, based on the supplied workshop guide and linked technical postmortem.
Company names describe guest developers'
affiliations, not corporate sponsorship or endorsement.

The eight photos use optimized, orientation-corrected WebP copies and separate
thumbnails in `src/assets/eforeveryone_event/`; original JPEGs remain unchanged.
The gallery has explicit previous/next controls, selectable thumbnails, descriptive
captions, and no autoplay. Only the selected full-size image loads.
Update its ordered `photos` list and matching image files to change the gallery.
Only publish photos and guest contributions you have permission to share.

The slide deck is hosted on this site at
`public/documents/e-for-everyone-workshop.pdf`; the popup opens that PDF directly
in a new tab without Google Drive. Replace the PDF at that path to update it.
The case study also links to the game's technical postmortem and the supplied
LinkedIn and NYU Game Center Instagram announcements. These are links rather
than social embeds, avoiding third-party scripts and login walls inside the popup.

## Demo Reel

The About Me modal uses `src/assets/hero/About-picture.webp`, an 800-pixel-wide
lossless WebP web copy of the original PNG. Its intrinsic dimensions reserve
space before loading, and the featured video loads only when played. About Me
retains its original separate blur backdrop, modal layers, and translucent
panel styling in a scrollable overlay; background animations pause while
either About Me or the demo reel viewer is open.
About Me enters with a 220 ms fade and an 8-pixel upward movement. The
animation is disabled when the visitor prefers reduced motion.

The About Me viewer (`#about`) includes a **Watch Demo Reel** button.
Append `#demo-reel` to the website URL to open the reel directly. Closing the
player returns to About Me; browser Back and Forward also navigate the viewer.

The web-ready video is in `public/videos/demo-reel.mp4`, with its poster in
`public/videos/demo-reel.jpg`. It is a 1080p/60fps H.264/AAC copy optimized
for streaming (MP4 fast start); the original file is not modified or included.
The original 60fps frame rate is preserved so fast motion remains smooth.
The player loads only when opened, supports native playback controls and mobile
inline playback, and offers a link to open the video separately.
The player uses an opaque, unblurred overlay outside the animated page. While
it is open, the page is hidden and non-interactive with its size reserved, so
the browser can skip background layout and painting. The reel buffers only
when its player is opened;
closing the player restores the page without resetting its state or layout.
Background CSS animations, Rive rocket effects, and orbital animation loops
pause while the popup is open and resume when it closes.
Inside the popup, `public/demo-reel-player.html` provides a lightweight,
isolated native video player. It keeps playback separate from React and the
animated page while retaining volume, seeking, and fullscreen controls.

To replace the reel, put a web-optimized MP4 and matching JPG poster at those
paths. Keep the video below 50 MB to avoid GitHub's large-file warning
(the hard per-file limit is 100 MiB). These public files
are copied into the production build without bundling them into JavaScript.

## 3D Collection Direct Links

Append a hash below to the website URL (for example,
`https://your-domain.com/#3d-character-modeling`). Collection links scroll to
the 3D collection and select its card on mobile. Image links also open the
gallery at the specific image. Gallery arrows and dots update the URL so the
current image can be shared; closing the gallery restores its collection hash.

| Collection / Image | Hash |
| --- | --- |
| 3D Character Modeling | `#3d-character-modeling` |
| Pumpkin Character - Front View | `#3d-character-modeling-pumpkin-front-view` |
| Pumpkin Character - Side View | `#3d-character-modeling-pumpkin-side-view` |
| Pumpkin Character - Alternative Design | `#3d-character-modeling-pumpkin-alternative-design` |
| Pumpkin Character - Action Pose | `#3d-character-modeling-pumpkin-action-pose` |
| Sonic Character - Core Design | `#3d-character-modeling-sonic-core-design` |
| Sonic Character - Environment Integration | `#3d-character-modeling-sonic-environment-integration` |
| Sonic Character - Final Render | `#3d-character-modeling-sonic-final-render` |
| 3D Interior Space | `#3d-interior-space` |
| Cozy Fireplace Scene | `#3d-interior-space-fireplace` |
| Modern Living Room | `#3d-interior-space-living-room` |
| Window View Scene | `#3d-interior-space-window` |

Existing `#3d-environment-art` and its video-specific hashes remain supported.

## Dependencies

This project uses the following major dependencies:

- React 19
- Vite 6
- TailwindCSS 4
- Framer Motion (for animations)
- EmailJS (for contact form functionality)
- Lucide React (for icons)
- Rive App (for animations)
- React Intersection Observer (for scroll animations)

## Contact Information

If you need any assistance or have questions about the project, please contact:

**Christian Gutierrez**  
CrixiumDigital  
Email: cristianccggg@gmail.com  
Website: [www.crixiumdigital.com](https://www.crixiumdigital.com)

---
