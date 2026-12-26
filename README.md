# Open World Legends

A landscape-first 3D open-world browser game prototype for Android and PC, built with HTML, CSS, JavaScript and Three.js.

## Run
Serve this folder over HTTP (ES modules do not reliably run from file://). For example: `python -m http.server 8000`, then open `http://localhost:8000`.

## Controls
- WASD / arrow keys: walk or drive
- E / ENTER: enter or exit a nearby car
- Space: brake
- Shift: sprint
- Pause button: pause/resume

## Current build
Procedural city blockout, player capsule, basic vehicles, third-person camera, keyboard/touch controls, HUD and landscape-first layout.

## Known limitations
This is an early prototype, not a finished GTA-scale game. Three.js currently loads from jsDelivr, so the build requires internet and is not yet offline. Collision, missions, pedestrian/traffic AI, audio, full save slots and production mobile optimization remain to be implemented.

## Meshy character asset
A game-ready protagonist was generated and rigged in Meshy. See `assets/meshy/README.md` for task details and the current download restriction. No image-generation step was used.

## Roadmap
1. Integrate downloadable character GLB and walking animation.
2. Add robust collisions and vehicle physics.
3. Add NPCs, traffic and original missions.
4. Add local assets, service worker and verify airplane-mode operation.
5. Profile and optimize on mid-range Android devices.

Use original assets and branding; do not copy GTA maps, characters, logos, or music.