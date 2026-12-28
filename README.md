# Open World Legends — Coastal prototype 0.4

Landscape-first 3D browser prototype for Android and PC. Built with HTML, CSS, JavaScript and Three.js.

## Run
Serve the repository over HTTP or enable GitHub Pages from the main branch root. Three.js loads from a CDN on the first visit. On HTTPS, a service worker attempts to cache the game for subsequent offline visits; allow the initial cache to finish. Offline behavior is not yet device-tested. WebGL support is required.

## Controls
- WASD / arrows: move or drive
- E: enter or exit a nearby car
- Space: brake
- Shift: sprint
- Escape or pause button: menu
- Touch controls appear on mobile; rotate to landscape.
- Menu: start, load, save position, graphics quality.

## Current features
- 1 km by 1 km land area, coastal ocean and promenade
- Procedural city, academy campus, sky gradient and street markings
- Six player-accessible cars in three basic body variants, plus moving traffic
- Third-person camera, building and boundary collisions, minimap and speed display
- Coastal exploration objective, local position save/load
- Instanced static geometry for improved performance; four-sided building facades

## Limitations
This is an early prototype, not a finished realistic AAA game. 32 basic pedestrians and 8 moving traffic vehicles are present. Detailed interiors, full mission system, audio and fully verified offline packaging are not yet complete. No browser or physical-device playtest has been performed for this update. The ocean is a flat surface. Saved positions now preserve vehicle selection and exploration progress.

## Meshy
See assets/meshy/README.md. The character model download was blocked by the Meshy free plan; it is not integrated. Avoid spending credits or upgrading without checking with the user.

## Next tasks
1. Test on Android and PC; profile frame rate and fix camera/control issues.
2. Add detailed vehicle models, buildings, pedestrian and traffic systems.
3. Add original missions, settings, audio and robust saves.
4. Bundle dependencies locally and test offline operation.
5. Integrate properly licensed 3D assets when available.

Use original assets and branding, not copied GTA assets.
