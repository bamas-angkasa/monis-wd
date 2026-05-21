# Monis Workspace Configurator

An immersive visual configurator for renting workspace setups in Bali.

## Short Description

Monis is a polished frontend MVP for digital nomads, remote workers, founders, and startups who want to design and rent a premium workspace setup without browsing a flat furniture catalog. The experience uses a cinematic, luxury tropical workspace aesthetic with warm glass UI, editorial typography, and realistic composed room previews.

## Approach

I used a hybrid scene system instead of real 3D to keep it performant and polished within a 4-8 hour challenge window. The current MVP uses real composed room renders for the main preview so the workspace feels integrated, while the configurator state, pricing, and summaries stay interactive.

This avoids the pasted-on look that can happen when separately generated desk, chair, and monitor PNGs are layered over a photorealistic room with mismatched perspective, shadows, and lighting.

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
    workstation_empty.png
    living_empty.png
    garage_empty.png
    gaming_empty.png
    01-workstation-room.png
    02-living-room.png
    03-garage-room.png
  workspace/
    desks/
      desk-1.png
      desk-2.png
      desk-3.png
    chairs/
      chair-1.png
      chair-2.png
      chair-3.png
    monitors/
      monitor-single.png
      monitor-dual.png
      monitor-triple.png
    accessories/
      lamp.png
      plant.png
      laptop.png
      keyboard.png
      mouse.png
      drawer.png
    shadows/
      desk-shadow.png
      chair-shadow.png
      monitor-shadow.png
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
