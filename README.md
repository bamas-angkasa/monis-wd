# Monis Workspace Configurator

An immersive visual configurator for renting workspace setups in Bali.

## Short Description

Monis is a polished frontend MVP for digital nomads, remote workers, founders, and startups who want to design and rent a premium workspace setup without browsing a flat furniture catalog. The experience uses a cinematic, luxury tropical workspace aesthetic with warm glass UI, editorial typography, and custom generated vector room previews.

## Approach

I used a generated vector scene system instead of real 3D or photoreal object compositing to keep it performant and polished within a 4-8 hour challenge window. The current MVP layers matching SVG rooms, desks, chairs, monitors, and accessories in fixed placement slots, so the result stays consistent as users configure the setup.

This avoids the pasted-on look that can happen when separately generated photoreal desk, chair, and monitor PNGs are layered over a room with mismatched perspective, shadows, and lighting.

The UX is inspired by The Sims build mode, IKEA planner, and premium room configurators. Users can select room vibes, desks, chairs, monitor setups, and accessories, then see the workspace update visually with a live monthly rental price and checkout summary.

## Tech Choices

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Lucide React icons
- Google font pairing: Fraunces and Manrope

## Running Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Asset Folder Expectations

The app is ready for swappable PNG assets in:

```txt
public/assets/
  backgrounds/
    workstation_vector.svg
    living_vector.svg
    garage_vector.svg
  workspace/
    desks/
      desk-1.svg
      desk-2.svg
      desk-3.svg
    chairs/
      chair-1.svg
      chair-2.svg
      chair-3.svg
    monitors/
      monitor-single.svg
      monitor-dual.svg
      monitor-triple.svg
    accessories/
      lamp.svg
      plant.svg
      laptop.svg
      keyboard.svg
      mouse.svg
      drawer.svg
```

## What I Would Improve With More Time

- Drag-and-drop placement
- Saved presets
- Shareable setup links
- Real inventory and availability
- Real checkout flow
- AI setup recommendation
- AR room preview
- Multi-room configurator
- Better asset extraction pipeline
