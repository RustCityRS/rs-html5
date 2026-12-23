# RuneTek7 HTML5 client 858

The TypeScript client in `src/` targets the October 20, 2015 HTML5 build, revision 858.1. The browser loads one JavaScript module, `client.js`, with four embedded Web Workers. It uses WebGL, optional WebGPU scaling, Web Audio, WebSockets and browser storage. There is no Lazarus runtime, native library or WebAssembly dependency.

The TypeScript tree is a one-time reconstruction of the supplied scripts. The package structure follows the responsibilities of the 858 code. The original language, source paths and local names cannot all be recovered from the shipped bundles. Unresolved members keep stable numeric names. Some APIs still use dynamic types, and five unclassified tables live in `src/jagex7/unidentified`.

<center><img width="1334" height="980" alt="image" src="https://github.com/user-attachments/assets/4c284e5a-0748-4d14-925b-9c682e899667" /></center>

Visit [rs-lazarus/rs3/858/](https://github.com/RustCityRS/rs-lazarus/tree/rs3/858) for the RuneTek5 Java → Wasm client equivalent.

## Build

Use Bun and Node 24. TypeScript 7 checks the client. The bundler uses the TypeScript 6 compiler API through the `typescript6` alias to select which method names Terser can shorten. The test suite uses Node's VM modules and built-in TypeScript stripping. From the client checkout, run

```powershell
bun install --frozen-lockfile
bun run build
```

All build output goes into `dist/` at the project root. Bun and Terser bundle the client, four workers, static images and third-party notices into `dist/client.js`. The client displays the embedded splash GIF in the launcher's `#loadingImage` element. The build also copies the preview and debug pages. Each worker starts from a Blob URL and runs in its own global scope.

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
- Reduced clicks between music packets and added short fades when changing volume or stopping sounds.
- Restored nearby water, fire and other ambient sounds at normal speed and on the correct floor.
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
- Fixed health bar priority and expiry when multiple hits arrive together.
- Fixed delayed hitmarks and script hooks on interface updates.
- Fixed interface keyboard shortcuts and cache-backed mouse cursors.
- Kept custom cursors visible at browser edges while preserving the click position.
- Scaled the login background to fill larger windows without stretching the artwork or resizing the login form.
- Kept the decorative login border visible across windows wider than 2,000 pixels.
- Corrected quest, animation, skill, varbit and quick-chat decoding.
- Spread shader compilation across frames and delayed the loading indicator to avoid flicker.
- Sent `clientready` after the login screen renders.
- Fixed the lobby clock offset so remaining membership time no longer becomes `NaN`.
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
bun run test:cursor
bun run test:audio
bun run smoke http://127.0.0.1:18858/html5/ --preferences --screenshot build/login.png
```

## Credits

Walied worked on general deobfuscation and worker integration. zwyz wrote the deobfuscator tooling. Pea2nuts contributed to deobfuscation. The original third-party notices are in [LICENSE.txt](LICENSE.txt).
