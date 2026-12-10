---
"react-interlude": major
---

`useInterlude` follows the curtain in every cycle, and the new `useInterludeOnce` returns the same fields for the first cycle only: once the curtain is idle for the first time, it stays as that cycle ended. The flags that mixed the two are removed.

- New `useInterludeOnce`, same fields as `useInterlude`, frozen after the first cycle. A component that reads only it stops re-rendering after the page load.
- `useInterlude` no longer returns `isActive`, `isPending`, `isLoading` and `isReloading`.
- `meta` and `InterludeRegister` are removed: the curtain and the hooks carry only state. Timings are the app's constants, imported where they're used.
- `until` runs until it settles once, then never again: later cycles are ready as soon as the curtain is free to leave.

### Migration

| 1.x            | 2.0                                       |
| -------------- | ----------------------------------------- |
| `isActive`     | `!isIdle`                                 |
| `isPending`    | `useInterludeOnce()`: `isCovered`         |
| `isLoading`    | `useInterludeOnce()`: `!isIdle`           |
| `isReloading`  | `!isIdle && cycle > 1`                    |
| `meta`         | import the constant directly              |
| `!isPending` to play animations once | `useInterludeOnce()`: `isLeaving \|\| isIdle` |
