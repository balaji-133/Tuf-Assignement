# Cinematic Wall Calendar Component

An immersive, physics-inspired interactive React application that replaces conventional, flat date-pickers with a tactile, screen-dominating experience. Built over standard bounds simulating deep parallax spacing, glassmorphic optics, and real-world paper physics.

## 🌟 Core Features Included

*   **Cinematic Immersive Layout:** Dumps margins to consume 100% of the screen. Utilizes mathematical reverse background-mouse tracking for dramatic parallax depth and subtle breathing overlays.
*   **Glassmorphic Magnetic Grid:** The primary component is an elegant, blurred transparent glass pane. A dynamic ambient radial glow precisely tracks pointer movement, physically lighting up the days seamlessly out from the exact `(x, y)` focal point of your cursor.
*   **Day Range Selector:** Classic bounding selectors refined. Explicit clicking spans a highlighted visual track anchoring your `start` and `end` times across the matrix effortlessly.
*   **Dynamic Notes & Persistence:** Rapidly double clicking spawns an absolute positioned *Sticky Note* that anchors spatially using Framer Motion springs. Changes are intrinsically hooked to the system's `localStorage`.
*   **3D Page Flip Physics:** Modifying the current month explicitly leverages `translateZ` and `rotateX` CSS bounds mapped cleanly through GSAP/Framer to simulate the tactile action of flipping a true wall-calendar.
*   **Theme Switching Engine:** A programmatic `Fast-Average-Color` algorithm natively extracts the exact baseline Hex map underlying your chosen High-Fidelity imagery, aggressively piping the output into Tailwind's global state vars to cohesively theme the app context.
*   **Vital Markers:** Mark dates as "Vital" and they will emit a small, golden glowing aura inside the main grid. 

## 🛠️ Tech Stack Used

*   **Framework**: React (Vite - JavaScript)
*   **Styling**: Vanilla Tailwind CSS v3 leveraging local dynamically updated global `:root` CSS custom variables. 
*   **Animations Engine**: `Framer-Motion` to handle declarative layout presence shifts and `rotateX` transitions effortlessly.
*   **Data Models**: `date-fns` for rigid and robust layout date-math calculation.
*   **Data Persistence**: Pure Browser `localStorage`.

## 🚀 How to pull and run locally

1. **Clone the sequence:**
   ```bash
   git clone https://github.com/balaji-133/Tuf-Assignement.git
   cd Tuf-Assignement
   ```
2. **Install the node environment:**
   ```bash
   npm install
   ```
3. **Run the local dev engine:**
   ```bash
   npm run dev
   ```
4. Access `http://localhost:5173` through modern chromium or webkit rendering engines.

## 💡 Custom Feature Ideas to Try Next

*   **Multi-Calendar Binding**: Expand local storage mapping natively using browser sockets to bind multi-window updates instantly.
*   **Audio Haptics**: Wire up a small `.mp3` paper "thwack" rustle anytime the `rotateX` method fires passing new months. 
*   **Weather Extraction**: Rather than just color tracking, parse geographic coordinates into the hero image and map a lightweight open APIs to add a rain/snow animated overlay natively.

## 🌐 Deploying to GitHub Pages 

If you want to effortlessly ship this project live on Github Pages:

1. In your `vite.config.js`, add `base: '/Tuf-Assignement/'` (which matches your GitHub repo name perfectly).
2. Install the `gh-pages` tooling: `npm install -D gh-pages`
3. In `package.json`, add `"predeploy": "npm run build"` and `"deploy": "gh-pages -d dist"` into your `scripts` tag block.
4. Run:
   ```bash
   npm run deploy
   ```
5. Navigate to your specific GitHub repo configuration settings page (Settings > Pages block) and ensure it recognizes the generated `gh-pages` branch path. Done!
