# Interlude

The provider. It renders the curtain next to its children and runs the [lifecycle](./lifecycle.md).

```ts
Interlude(props: InterludeProps): JSX.Element
```

| Prop            | Type                                        | Required | Default     |                                                                   |
| --------------- | ------------------------------------------- | -------- | ----------- | ----------------------------------------------------------------- |
| `curtain`       | `ComponentType<InterludeCurtainProps>`      | yes      |             | the component that draws the curtain, see [Curtain](./curtain.md) |
| `initialStatus` | `"covered" \| "idle"`                       |          | `"covered"` | whether the page starts covered                                   |
| `hold`          | `number`                                    |          | `0`         | milliseconds the curtain stays covered at least                   |
| `until`         | `(signal: AbortSignal) => Promise<unknown>` |          |             | what the curtain waits for before leaving                         |
| `persist`       | `boolean`                                   |          | `false`     | keeps the curtain mounted while idle                              |
| `children`      | `ReactNode`                                 |          |             | the page                                                          |

## Behavior

- The curtain is rendered before `children`, as a sibling. `Interlude` adds no element of its own.
- While `idle` the curtain is unmounted, unless `persist` is on: then it stays, with `status: "idle"`.
- With `initialStatus="covered"` the page starts covered and the curtain leaves as soon as `hold` and `until` are done.
- With `initialStatus="idle"` nothing covers the page until `cover()` is called.
- `initialStatus` is read on mount only.
- `hold` is counted from the moment the curtain is fully covered, and runs side by side with `until`. It is read at that moment.
- `until` runs when the curtain is covered and free to leave, with a signal that aborts if `cover()` is called again or `Interlude` unmounts. It runs again only if it was aborted: once it settles it never runs again, it's what the page needs before it's first shown. With `initialStatus="idle"` that is the first time `uncover()` lets the curtain leave.
- A rejected `until` is reported with `reportError` and counts as done.
- To wait for something on a later navigation, await it between `cover()` and `uncover()`.
- It's a client component (`"use client"`).

## Types

The package exports three types:

- `InterludeProps`: the props of `Interlude`, for a component of your own that wraps it.
- `InterludeCurtainProps`: the props of the curtain.
- `InterludeStatus`: `"idle" | "entering" | "covered" | "leaving"`.

## Example

```tsx
<Interlude curtain={Curtain} hold={600} until={() => document.fonts.ready}>
  <App />
</Interlude>
```
