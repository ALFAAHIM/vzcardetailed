# VZ DETAILED – Premium Car Wash & Detailing Studio

A modern, high-performance static website for **VZ DETAILED**, a premium vehicle detailing studio located in Kalamassery, Kochi.

## Features
- **Scroll-bound Image Sequence**: A premium 120-frame animation in the hero section displaying a car washing and detailing sequence that advances/reverses dynamically as the user scrolls.
- **Double-Motion Parallax**: The canvas containing the sequence slides at a customized speed (`18%` scroll offset) relative to the page, creating an elegant sense of 3D depth.
- **Orbitron Brand Typography**: High-tech, sporty geometric sans-serif logo branding integrated seamlessly.
- **Responsive Layout**: Designed to look stunning on desktops, tablets, and mobile screens.
- **Mobile Optimized**:
  - Compact text clamping for small screens.
  - Locked canvas resolution rendering (1:1 with source frames) to prevent blurring and save memory.
  - Cached preloading with a glassmorphic percentage loading bar.
  - Prevented canvas resizing thrashing on mobile browser scroll events.

## Local Development & Testing
You can serve the static site locally. A lightweight PowerShell server is provided in the repository's scratch workspace folder for testing.

To run:
1. Open PowerShell in the root directory.
2. Run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File server.ps1
   ```
3. Open your browser to `http://localhost:8000/`.
