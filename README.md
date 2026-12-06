# Decimal Automation — React Website

A modular React + Vite website inspired by the uploaded reference video.

## Features
- Animated electric-blue halftone / pixel field and moving orbital strokes (Canvas)
- Floating white navigation
- Separate routed pages: Home, Services, Offerings, How We Engage, About, Contact
- Reusable components and central service data
- Responsive layouts
- `prefers-reduced-motion` support

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Structure
```text
src/
  components/  # Navbar, hero, footer, reusable sections and visuals
  data/        # Manufacturing service catalogue and offerings
  pages/       # Route-level page components
  App.jsx      # Routes and shared layout
  main.jsx     # React entry point
  styles.css   # Global styles and responsive design
```

Company identity currently uses a temporary text logo for Decimal Automation. Replace it with approved brand assets, colours, contact details and social links when available.

## Performance notes
- Ambient canvas animation is capped at 30fps.
- Device pixel ratio is capped to 1.35 and dot spacing is increased to reduce draw calls.
- Animation pauses when the browser tab is hidden.
- Resize work is debounced.


## Visual motion and branding update

- Replaced the temporary navbar mark with the supplied transparent Decimal Automation logo.
- Added a lightweight SVG manufacturing scene to the home hero: an articulated robotic arm, moving conveyor parts, blueprint grid and scanning beam.
- Added restrained reveal-on-scroll transitions across page sections and content cards.
- Added subtle hover lift, icon motion and button gloss effects.
- Respects `prefers-reduced-motion`; the decorative animations are disabled for visitors who request reduced motion.
- The industrial arm is vector/CSS animation rather than a looping video, keeping the page lighter and responsive.


## Pick-and-place and dashboard layout update

- The hero visual is now a looping Cartesian robotic pick-and-place cell: the gripper lowers, closes around a component, lifts it, travels along the gantry, releases it at the destination conveyor, and returns.
- The factory performance dashboard is moved out of the hero into a dedicated Manufacturing Intelligence section on the homepage.
- The uploaded dashboard screenshot is represented by the existing responsive React dashboard component, so it remains crisp at different screen sizes.
- The existing logo, glossy navigation, page routes, palette and other interactions are retained.

- The dashboard image supplied in the latest update is reused in the dedicated Manufacturing Intelligence section.


## Company contact details
- Email: business@decimal-automation.com
- Phone: +91 9840451019
- Location: Chennai, Tamil Nadu, India

## Home page visual placement
- The animated robotic pick-and-place workcell remains in the hero.
- The supplied manufacturing intelligence dashboard image is displayed separately in the Manufacturing Intelligence section below the connected-operations content.
- The footer and Contact page display the official email, phone number and location.


## Latest update — pick-and-place, contact and motion

- The hero uses the animated industrial pick-and-place robot workcell.
- The supplied manufacturing intelligence dashboard image is shown in its dedicated dashboard showcase section.
- The supplied blue-indigo transparent logo is used in the navbar and footer.
- Official contact details are shown in the footer and contact page:
  - business@decimal-automation.com
  - +91 9840451019
  - Chennai, Tamil Nadu
- Added a short branded loading screen.
- Added staggered reveal-on-scroll transitions to cards, sections, dashboard content and contact information.
- Existing reduced-motion support is retained.


## Visual refinement update

- Removed the visible outer navbar shell; only the floating, rounded, glossy navbar remains.
- Reworked scroll entrances so headings wipe in, hero visuals scale in, cards rise with stagger, content rows slide, dashboard imagery reveals with depth, and footer/contact details fade softly.
- Replaced the previous robotic-arm illustration with a redesigned white industrial arm, metallic joints, a clearer two-station conveyor, and a left-to-right pick-and-place motion.
- Preserved the existing blue-indigo logo, palette, contact details, dashboard showcase, and page content.
