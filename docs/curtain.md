# Curtain

The component you write and pass to `Interlude` as `curtain`. It receives the current status and tells `Interlude` when its animation is over.

```ts
Curtain(props: InterludeCurtainProps): ReactNode
```

| Prop               | Type                               | Required | Default |                                                                    |
| ------------------ | ---------------------------------- | -------- | ------- | ------------------------------------------------------------------ |
| `interlude.status` | `InterludeStatus`                  |          |         | `"entering"`, `"covered"`, `"leaving"`, or `"idle"` with `persist` |
| `interlude.done`   | `(event?: SyntheticEvent) => void` |          |         | call it when the `entering` or `leaving` animation ends            |

Both are passed by `Interlude`. Their type is `InterludeCurtainProps`.

## Behavior

- `entering` and `leaving` wait for `done`: without it the curtain never moves on.
- `done` acts only on the status it was given for: a call that arrives late, after the status has changed, is ignored. A call while `covered` or `idle` does nothing.
- Passed an event, `done` ignores it unless it comes from the element that has the handler. Animations of children, bubbling up, don't end the status. With CSS, pass it to `onAnimationEnd` or `onTransitionEnd`. With Motion, call `done()` with no argument from `onAnimationComplete`.
- With `prefers-reduced-motion: reduce`, `entering` and `leaving` are skipped: the curtain goes straight to `covered` and straight to `idle`. The preference is read each time the curtain covers or leaves.
- With `initialStatus="covered"` the first status is `covered`: there is no `entering` on page load.
- `covered` needs nothing: the curtain stays until `Interlude` lets it leave.
- The curtain is unmounted while `idle`, unless `Interlude` has `persist`.
- It re-renders when its status changes, not every time `Interlude` re-renders.

## Example

```tsx
const Curtain = ({ interlude: { status, done } }: InterludeCurtainProps) => {
  return <div className="curtain" data-status={status} onAnimationEnd={done} />;
};
```

```css
.curtain {
  position: fixed;
  inset: 0;
  background: black;
}

.curtain[data-status="entering"] {
  animation: curtain-in 600ms both;
}

.curtain[data-status="leaving"] {
  animation: curtain-out 600ms both;
}

@keyframes curtain-in {
  from {
    translate: 0 100%;
  }
}

@keyframes curtain-out {
  to {
    translate: 0 -100%;
  }
}
```
