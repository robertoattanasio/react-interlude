# react-interlude

Loading screens for React: it decides when a curtain covers the page and when it leaves, the curtain's animation is the consumer's. Public package on npm.

## Shared rules

What every package shares is written once, in `node_modules/@robertoattanasio/tools/docs/`: [code.md](./node_modules/@robertoattanasio/tools/docs/code.md), [package.md](./node_modules/@robertoattanasio/tools/docs/package.md), [release.md](./node_modules/@robertoattanasio/tools/docs/release.md). Read them first. Below, only what is true in this package.

## Docs

- [README.md](./README.md): install, links to the docs.
- [docs/](./docs/): [interlude.md](./docs/interlude.md), [curtain.md](./docs/curtain.md), [use-interlude.md](./docs/use-interlude.md), [use-interlude-once.md](./docs/use-interlude-once.md), [lifecycle.md](./docs/lifecycle.md).

Read the relevant doc before changing the package. When a prop, a status or a transition changes, update its doc in the same change.

## Structure

```
index.ts                  the only barrel
src/
  interlude.tsx           the provider
  interlude.hook.ts       useInterlude and useInterludeOnce, public; the timeline, the release and the waiter, internal
  interlude.reducer.ts    the state machine
  interlude.helper.ts     the reduced motion check, the abortable wait
  interlude.constant.ts   the two contexts, the reduced motion query
  interlude.type.ts       public types, state and actions
```

## State

- `status` is what the curtain shows, `target` is where it's going: `covered` or `idle`.
- The state also holds `ready` (the curtain is free to leave in this cycle), `cycle`, and `once`: a copy of `status`, `ready` and `cycle` that follows them until `status` is `idle` for the first time, then never changes. The flags of `useInterlude` and `useInterludeOnce` are derived from them in `useInterludeTimeline`, with the same function, and reach the hooks through two contexts, so a component that reads only the once context stops re-rendering after the first cycle.
- `until` runs until it settles once, then never again: the release effect keeps that in a ref.
- Every change goes through `interludeReducer`. Hooks dispatch actions, never set state.
- The release effect runs only while `status` is `covered` and `target` is `idle`. Its `AbortController` is aborted by the cleanup.
- `done` carries the status it was created for: the reducer ignores it if the status has changed.
- Reduced motion is read when `cover` and `leave` are dispatched, and skips `entering` and `leaving`.
- The promises of `cover` and `uncover` resolve when the status settles, or when `Interlude` unmounts.

## Conventions

- The package draws nothing: no element, no style, no animation. The curtain is the consumer's.
- Public types are prefixed `Interlude`. Only three are exported from `index.ts`, the ones a consumer writes by hand: `InterludeProps`, `InterludeCurtainProps`, `InterludeStatus`. The others stay internal. `InterludeProps` are the props of `Interlude`, `InterludeCurtainProps` the props of the curtain. The current state is `status` everywhere, typed `InterludeStatus`.
- Constants are UPPER_SNAKE_CASE, prefixed `INTERLUDE_`.
- Files that run in the browser are `"use client"`.
- React 19.2 is needed for `useEffectEvent`. React and React DOM are peer dependencies, no other dependencies.
