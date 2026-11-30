# Shift

This game was created during the month of November 2026 for GitHub's Game Off 2026. The theme for this challenge is "shift".

## Dependencies

- Three.js for graphics
- Cannon-es for physics
- ZzFX for sound effects

## Dev Mode

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. 

Press Shift to toggle the camera view in dev mode; this shortcut is not available in production.

## Production build

The standard build outputs the multi-file web version to `dist/` that must be run using a server.

```sh
npm run build
npm run preview
```

To build a single HTML file that can be downloaded and opened directly in a browser:

```sh
npm run build:standalone
```

The self-contained file is `dist-standalone/index.html`.
