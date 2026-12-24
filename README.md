# rs-html5

Decompiles and deobfuscates RuneScape HTML5 clients into strict TypeScript projects that run in the browser, with WebGL and Web Workers.

<img width="1392" height="977" alt="image" src="https://github.com/user-attachments/assets/f60abb28-4301-4e1b-a0b1-caed2c0e81a6" />

## What it does

- Reads the client's `bootstrap.js` and four worker scripts, checks their SHA-256 hashes against `client.json` and reads the revision from the game shell.
- Parses each script in its own global scope. A name in the client and the same name in a worker can refer to different functions.
- Folds constant expressions, simplifies branches and inlines temporary variables where doing so preserves the order of evaluation.
- Applies the mapping file to modules, properties and the fields the client and its workers exchange. Unmapped symbols follow the rs-lazarus naming convention. Classes, methods and fields start at `class_1`, `method_1` and `field_1`. Parameters start at `arg0` and locals at `var1` in each function.
- Prints original keys above declarations. For example, `// 780 obf: bootstrap.ts._chp` above `model$1` points to class `bootstrap.ts` and property `_chp` in the [780 mapping](clients/rs3/780/mapping.tsv). Worker keys start with their own script name. Declarations with no original key are marked as synthetic.
- Matches functions, their callers and the constants they use across revisions to suggest names for a new mapping.
- Finds the clientscript command table, its handlers and operand widths. Relinks the command IDs when a mapping supplies different IDs for the cache.
- Reconstructs classes, inheritance, object methods and module-level state. Rewrites calls to forwarding factories with `new`. Keeps pooling and callback factories where the client relies on them.
- Converts local variables and functions to `const`, `let` and arrows where scope and receiver rules allow. Emits TypeScript modules and preserves each script's original registration order in `tools/order.json`. The bundler uses `tools/names.json` to restore runtime names for browser and worker interoperability.
- Traces arguments through calls, fields, arrays and factories within each client and worker. Reuses exported types such as `Packet` and `ObjTypeCustomisation` when the evidence identifies the type and the callers agree.
- Infers setter inputs from field assignments and lookup defaults from decoded values. Removes redundant casts and unused field reads. Moves independent counters into the loops and branches that use them.
- Simplifies parameter lookups with optional chaining and nullish coalescing. Keeps zero and empty strings as stored values. Removes overwritten constructor defaults when the original field order and observable effects can be preserved.
- Keeps local interfaces for option bags, partial objects and unresolved inputs. Checks inferred signatures against the whole script with strict TypeScript. Emits typed constant tables, records, shader definitions and clientscript handlers.
- Fixes browser input, saved graphics settings, audio playback, rendering and JS5 decompression. Checks the code each fix expects to change.
- Corrects projectile trajectories and the order and expiry of health bars. Keeps animation decoding consistent between the client and its workers.
- Copies the browser helpers from `std/` into each project. The client loads cursor sprites from the cache, fits the login artwork to the canvas and can use WebGPU to scale the finished WebGL frame.
- Writes the boot code, `tsconfig.json`, `package.json` and `client.html`, type-checks the client and its workers, then minifies and bundles them with the splash image into `dist/client.js`.

## Usage

### Requirements

- Stable Rust (the workspace uses edition 2024)
- [Bun](https://bun.sh), on `PATH`, to install the generated project's packages and bundle the client
- [Node.js 24](https://nodejs.org/), on `PATH`, to run the TypeScript inference pass
- Google Chrome, only for the browser tests

### Browser compatibility

| Browser | JS engine      | HTML5 client                 |
|---------|----------------|------------------------------|
| Chrome  | V8             | Covered by the browser tests |
| Firefox | SpiderMonkey   | Untested here                |
| Safari  | JavaScriptCore | Untested here                |

The bundle targets ES2022. The client uses WebGL, Web Workers, WebSockets and Web Audio. The browser tests start each client, load the embedded workers and check the revision sent in the first JS5 request.

WebGPU is optional. On high-density displays the client can use it to scale the WebGL canvas. Add `?webgpu=0` to `client.html` to disable the upscaler. Use `?ssaa=2` to request twice the scene resolution in each direction, subject to the renderer's size limits, or `?ssaa=1` to keep the original resolution.

### Build

```sh
cargo build --release --locked
```

This builds the decompiler (`target/release/html5`). Run the commands below from the workspace root.

### Decompile a client

```sh
./target/release/html5 decompile --all
./target/release/html5 decompile 783
./target/release/html5 decompile clients/rs3/831/obf/bootstrap.js -o out/client
```

The first command builds every revision under `clients/rs3/`. The other two build a single client by revision or by path. Each build uses that revision's own scripts, mapping, login key, `jav_config.ws` and splash image.

You can also run the command in a revision's README from that folder. It writes to the matching directory under `out/`, such as `out/rs3/780/` or `out/rs3/855/`. The [client index](clients/) links each HTML5 archive to its corresponding rs-lazarus branch. [780 build command](clients/rs3/780/README.md) · [855 build command](clients/rs3/855/README.md)

| Option                 | Meaning                                                                                                         |
|------------------------|-----------------------------------------------------------------------------------------------------------------|
| `--all`                | decompile every archived revision with its own mapping                                                          |
| `-o, --out <dir>`      | where to write the TypeScript project (default `out/rs3/<revision>/`)                                           |
| `-m, --mapping <file>` | mapping file with module names, properties, fixes and CS2 commands (default `mapping.tsv` beside `client.json`) |
| `--rev <number>`       | check the revision against the game shell                                                                       |
| `--cs2 <file>`         | override CS2 IDs with an HTML5 mapping, a Lazarus mapping or a `mnemonic,id` CSV                                |
| `--original-cs2`       | keep the command IDs from the original JavaScript                                                               |
| `--no-bundle`          | generate and type-check the TypeScript without building `dist/`                                                 |

The output directory holds `src/` (the client, `host/` and `workers/`), `tools/` (the browser launcher and bundler), `dist/`, `client.html`, `jav_config.ws`, the splash image, `README.md`, `LICENSE.md`, `tsconfig.json`, `package.json` and `bun.lock`. To type-check and rebuild a generated client after editing its TypeScript, run the following commands in its folder.

```sh
bun install --frozen-lockfile
bun run check
```

Serve `dist/` over HTTP and open `client.html`. The launcher reads `jav_config.ws` beside the page and uses the parameter IDs in `client.json` to point the client at the serving host. Each generated README lists the configuration values, explains the launcher's overrides and links to the same revision in rs-lazarus. To get past the initial connection, the host needs to serve a compatible JS5 cache and game server.

The decompiler checks the files it last wrote against hashes in `target/html5-outputs/` before replacing an output. If you've edited the project or cleared `target/`, use `-o` to write to a fresh directory.

[Publish clients](.github/workflows/clients.yml) builds all revisions on a manual run or a tag push. Manual runs produce downloadable projects. On a tag push, the workflow updates the `rs3/<revision>` branches together after all builds succeed.

### Relink clientscript opcodes

If a compatible cache numbers its CS2 commands differently, edit the `cs2` rows in the client's `mapping.tsv`. The decompiler applies them before it generates TypeScript.

| kind | class | member | desc | slot | start | name | comment |
| --- | --- | --- | --- | ---: | --- | ---: | --- |
| cs2 | bootstrap.wt | _rfq | `822:388:_qol:_qon` | 959 | | 959 | return |
| cs2 | bootstrap.bli | _rob | `858:406:_qwe:_qwg` | 907 | | 255 | return |

These rows come from the [822 mapping](clients/rs3/822/mapping.tsv) and the [858 mapping for OpenRS2 #1240](clients/rs3/858/mapping.tsv). The class and member identify the command. The descriptor records the revision, module number and fields for the opcode and operand width. The original index goes in `slot`, the cache ID in `name` and the mnemonic in `comment`. The first client keeps ID 959. The second looks up ID 255 and executes the command originally at slot 907.

Unlisted commands keep their original indices. The decompiler checks the source slots and rejects duplicate or out-of-range IDs. A Lazarus mapping or CSV matches by mnemonic. To remap an unnamed command, use an HTML5 row with the original member.

### Add a revision

Create `clients/rs3/<revision>/`. Put `bootstrap.js` and its four workers in `obf/`. Record the revision, minor version, sources, script hashes and browser parameter IDs in `client.json`. Include `jav_config.ws`, the splash image it names, `public-key.json` and a README with the build command. Use [an existing revision](clients/rs3/789/) as a guide.

Place `mapping.tsv` beside `client.json` or generate a candidate from the new folder.

```sh
../../../target/release/html5 init-mapping obf/bootstrap.js -o mapping.tsv
```

`init-mapping` compares the new bootstrap with the archive marked `mappingSource`. Check the suggested names, map the workers and their message fields, and add the applicable `fix` rows. Build and test every revision when changing shared code.

### Other commands

```sh
# Check the archive hashes and game shell version and list the worker URLs
./target/release/html5 audit 789

# Check the generator and the client publishing workflow
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
python3 -m unittest discover -s .github/scripts -p test_clients.py

# Regenerate every project and run the client and type inference tests
cargo run --release --locked -- decompile --all
node --test --test-concurrency=2 "crates/html5-cli/tests/*.mjs" "crates/html5-ts/inference/*.test.mjs"
```

## Client sources

The HTML5 scripts in [clients/rs3/](clients/rs3/) come from two archives.

- [Lost City Archive](https://archive.lostcity.rs/world.runescape.com/html5/client/) for [780](clients/rs3/780/), [783](clients/rs3/783/), [789](clients/rs3/789/), [822](clients/rs3/822/), [831](clients/rs3/831/), [854](clients/rs3/854/) and [855](clients/rs3/855/)
- [LostCityRS/RS858-NXT](https://github.com/LostCityRS/RS858-NXT/tree/58ff269c683c06f54ff71961207fa334ae464e40/obf) for [858](clients/rs3/858/), including upstream edits to `bootstrap.js` and `f.js`

The first seven archives preserved only the bootstrap. Their WebSocket probe and two asset workers use the archived implementations with message fields matched to each client. The JS5 worker uses the revision's own bootstrap modules for 822 through 855 and those from 822 for 780 through 789. Each `client.json` records the sources of the reconstructed workers.

The launcher configurations and splash images come from the corresponding [rs-lazarus](https://github.com/RustCityRS/rs-lazarus) revisions. Only [858](clients/rs3/858/cache.txt) includes a `cache.txt`, which links to [OpenRS2 cache 1240](https://archive.openrs2.org/caches/runescape/1240).

## Login RSA key

Each revision has its own `public-key.json`. Its `exponent` and `modulus` are hexadecimal strings. The decompiler writes them to `PublicKeys.LOGIN_RSAE` and `PublicKeys.LOGIN_RSAM` in the generated client and leaves the account appeal key alone.

Revisions 780 through 855 keep their archived login keys. The 64-byte moduli in 780, 783 and 789 are accepted only when both login fields match the archive. Revision 858 uses its configured server key for login and signed JS5 master index verification.
