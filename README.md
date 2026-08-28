# Main-thread worklet import reproduction

This ReactLynx app reproduces a main-thread worklet losing its `runOnBackground` module import when the app is rendered inside `<background-only>`.

The application has two small source files: [`src/index.tsx`](./src/index.tsx) mounts the fixture and [`src/Repro.tsx`](./src/Repro.tsx) contains only:

- a background-only state update;
- a `'main thread'` tap callback that calls the imported `runOnBackground` bridge;
- a counter that increments only when that bridge succeeds.

The separate `Repro` module is intentional: moving the component into the entry makes the bridge inline into the worklet and does not reproduce this issue.

There is no `globalThis.runOnBackground` workaround in this repository.

## Reproduce

```bash
npm ci
npm run verify:repro
```

`verify:repro` builds debug artifacts and checks that `main-thread.js` contains a bare `runOnBackground(...)` call, with no global bridge installed.

For the runtime symptom:

```bash
npm run dev
```

Open the development URL in a Lynx host, then tap **Tap to call runOnBackground**.

On an affected build, the device console reports `ReferenceError: runOnBackground is not defined` and **Background calls** remains `0`. A healthy build increments the counter.

## Validate the fixture

```bash
npm run typecheck
npm run build
```

The fixture pins ReactLynx `0.125.0`, the React Rsbuild plugin `0.19.1`, and Rspeedy `0.16.5`.
