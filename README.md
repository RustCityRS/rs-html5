# RuneTek7 HTML5 client 858

The TypeScript client in `src/` targets the October 20, 2015 HTML5 build, revision 858.1. The browser loads one JavaScript module, `client.js`, with four embedded Web Workers. It uses WebGL, optional WebGPU scaling, Web Audio, WebSockets and browser storage. There is no Lazarus runtime, native library or WebAssembly dependency.

The TypeScript tree is a one-time reconstruction of the supplied scripts. The package structure follows the responsibilities of the 858 code. The original language, source paths and local names cannot all be recovered from the shipped bundles. Unresolved members keep stable numeric names. Some APIs still use dynamic types, and five unclassified tables live in `src/jagex7/unidentified`.

## Build

Use Bun and Node 24. The test suite uses Node's VM modules and built-in TypeScript stripping. From the client checkout, run

```powershell
bun install --frozen-lockfile
bun run build
```

All build output goes into `dist/` at the project root. Bun and Terser produce `dist/client.js` with the third-party notices. The build also copies the preview page, debug page and splash image. Each worker starts from a Blob URL and runs in its own global scope.

Use `bun run build --development` for readable code with inline source maps. `bun run develop` serves [the preview](http://127.0.0.1:4000/client.html) from `dist/` and rebuilds on reload. The preview does not supply game data or a JS5 server.

## Display and audio

- High and Ultra enable 2× supersampling through the anti-aliasing setting. The renderer draws four samples per scene pixel and keeps the interface and mouse coordinates at their original size.
- Use `/html5/?ssaa=2` to request supersampling on other presets or `/html5/?ssaa=1` to turn it off. The renderer skips oversized targets above 16,777,216 pixels or the GPU's dimension limits.
- At display scales other than 100%, the client uses the sharp WebGPU filter from rs-lazarus when available. Use `/html5/?webgpu=0` for the regular WebGL canvas.
- Sound effects, ambient sounds, speech, world music and login music default to 50%. Saved slider values, including zero, take precedence.

## Client fixes

- Kept manual graphics settings and bloom across reloads.
- Kept area music playing silently while muted so raising the volume restores it.
- Resumed suspended Chrome audio on input and when returning to the tab.
- Fixed music stalls after late packets, jingles and quick area changes.
- Released old scene and water reflection buffers when resizing or leaving a world.
- Fixed texture speckles on cows and other models by rounding texture atlas slot IDs.
- Fixed error 1675 when blending two or three colour maps during area transitions.
- Corrected HDR texture brightness so lamp glows fade smoothly around the lanterns.
- Enabled mipmap filtering to reduce grain and shimmer on distant surfaces.
- Fixed a crash when loading the world's reserved white texture.
- Fixed texture atlas decoding and NPC model transfers between the client and its workers.
- Corrected water reflections, still water and underwater terrain decoding.
- Fixed terrain height offsets, point lights and shadow buffer cleanup.
- Fixed stale bounding boxes and projectile data when reusing objects.
- Fixed interface keyboard shortcuts and cache-backed mouse cursors.
- Corrected quest, animation, skill, varbit and quick-chat decoding.
- Spread shader compilation across frames and delayed the loading indicator to avoid flicker.
- Sent `clientready` after the login screen renders.
- Rejected corrupt JS5 downloads and retried failed requests.
- Fixed the `NaN` preload percentage and tracked completed cache requests through the last archive.
- Verified signed JS5 master indexes on HTTP and WebSocket before using their archive records.
- Checked downloaded archive indexes and groups with Whirlpool digests when present.
- Added LZMA decoding alongside BZip2, GZip and uncompressed JS5 data.
- Saved pending JS5 cache updates on page exit and stopped rewriting unchanged indexes.

## Verification

```powershell
bun run check
bun run test:atlas
bun run test:scaler
bun run test:audio
bun run smoke http://127.0.0.1:18858/html5/ --preferences --screenshot build/login.png
```

`check` runs the TypeScript checker, runs the offline tests and builds the minified output. The tests cover opcode registration, packet bytes, configuration decoding, JS5 transfers and client fixes. Use `bun run format` to format the source, tests and tools.

`test:atlas` checks texture slots and distant checkerboard filtering with Chrome's default WebGL backend and SwiftShader. `test:scaler` checks WebGPU presentation, resizing and fallback. `test:audio` checks audio recovery after suspension and same-tab reloads. These Chrome tests run without a game server.

`smoke` requires Chrome and a local server that serves the HTML5 client and revision 858 cache. Replace the example URL with your local launcher's URL. The test checks the single client script, all four embedded workers and the rendered login form without entering credentials. Use `--bundle dist/client.js` to check a local build before deployment. The optional `--preferences` flag selects a different graphics preset in a temporary browser profile, reloads the page and verifies all five values and the selected button.

## Credits

Walied worked on general deobfuscation and worker integration. zwyz wrote the deobfuscator tooling. Pea2nuts contributed to deobfuscation. The original third-party notices are in [LICENSE.txt](LICENSE.txt).
