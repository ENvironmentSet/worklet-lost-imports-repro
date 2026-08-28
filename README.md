This ReactLynx app reproduces a main-thread event handler losing its `runOnBackground` reference when the component is rendered only inside `<background-only>`.

## Reproduce

```bash
npm ci
npm run dev
```

Open the development URL in a Lynx host, then tap **Tap to call runOnBackground**.

On an affected build, the device console reports `ReferenceError: runOnBackground is not defined` and **Background calls** remains `0`. A healthy build increments the counter.
