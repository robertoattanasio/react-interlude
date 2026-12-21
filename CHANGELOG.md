# react-interlude

## 2.0.4
### Patch Changes

- a4e2d7e: Docs: the rules for agents move to `AGENTS.md`, and the README links the contributing guide.

## 2.0.3
### Patch Changes

- ac9297c: Shared tooling: the scripts, the Prettier and ESLint configs and the release workflow now come from `@robertoattanasio/tools`.

## 2.0.2
### Patch Changes

- 5e7e6f7: The source files are reorganised: `index.ts` sits at the package root and `src` is flat, one file per role (`interlude.tsx`, `interlude.hook.ts`, `interlude.reducer.ts`). Nothing changes in the API or in how it is imported.

## 2.0.1
### Patch Changes

- f260393: The docs ship in the package and can be imported: `react-interlude/README.md`, `react-interlude/docs/*`, `react-interlude/package.json`. Every table of props says whether the prop is required, the hooks list what they return under their own heading, and the pages now cover when `until` runs with `initialStatus="idle"`, how a pending `uncover()` behaves when `cover()` is called in between, and the error each hook throws. The docs moved to [dev.robertoattanasio.com/en/react-interlude](https://dev.robertoattanasio.com/en/react-interlude).

## 2.0.0
### Major Changes

- d2afe3d: `useInterlude` follows the curtain in every cycle, and the new `useInterludeOnce` returns the same fields for the first cycle only: once the curtain is idle for the first time, it stays as that cycle ended. The flags that mixed the two are removed.
  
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

## 2.0.0-next.0
### Major Changes

- d2afe3d: `useInterlude` follows the curtain in every cycle, and the new `useInterludeOnce` returns the same fields for the first cycle only: once the curtain is idle for the first time, it stays as that cycle ended. The flags that mixed the two are removed.
  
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

## 1.0.0
### Major Changes

- 7c8bbc5: Names change so the API reads without ambiguity, and `useInterlude` gets a flag for every common question about the curtain. The lifecycle is the same as 0.2.1. There are no aliases for the 0.x names.
  
  - `InterludeProps` are now the props of `Interlude`. The props of the curtain are `InterludeCurtainProps`.
  - The curtain reads `interlude.status` instead of `interlude.phase`, the same name and type as `useInterlude`.
  - `Interlude` takes `initialStatus` instead of `initial`.
  - `InterludePhase` is removed: use `InterludeStatus`.
  - `useInterlude` returns `cycle`, how many times the curtain has covered the page, and the flags `isIdle`, `isEntering`, `isCovered`, `isLeaving`, `isActive`, `isPending`, `isLoading`, `isReloading` and `isReady`.
  - `ready` is renamed `isReady`. `first` is removed: use `cycle`, `isPending` or `isLoading`.
  - The error thrown by `useInterlude` outside an `Interlude` now reads "useInterlude must be used inside an Interlude.".
  - Only the types a consumer needs are exported: `InterludeProps`, `InterludeCurtainProps`, `InterludeStatus` and `InterludeRegister`. `InterludeCurtain`, `InterludeInitial`, `InterludeTiming`, `InterludeMeta`, `InterludeTimeline` and `InterludeValue` are no longer exported.
  
  ### Migration
  
  | 0.x                                  | 1.0                                                        |
  | ------------------------------------ | ---------------------------------------------------------- |
  | `InterludeComponentProps` (provider) | `InterludeProps`                                           |
  | `InterludeProps` (curtain)           | `InterludeCurtainProps`                                    |
  | `interlude.phase`                    | `interlude.status`                                         |
  | `InterludePhase`                     | `InterludeStatus`                                          |
  | `initial`                            | `initialStatus`                                            |
  | `ready`                              | `isReady`                                                  |
  | `first`                              | `initialStatus === "covered" && cycle === 1`               |
  | `InterludeCurtain`                   | `ComponentType<InterludeCurtainProps>`                     |
  | `InterludeValue`                     | `ReturnType<typeof useInterlude>`                          |

## 0.2.1

The curtain is rendered before the children, so server-rendered HTML streams it first and it covers the page from the first paint on slow connections.

## 0.2.0

New `persist` prop: the curtain stays mounted when the interlude is idle, and gets `phase` set to `"idle"`. Because of this, `interlude.phase` can now be `"idle"` too.

## 0.1.0

First release. It starts from the code of `react-scrim` 3.0.0-unstable.1, renamed: `react-scrim` stays on 2.x for the people using it.
