# useInterludeOnce

The same fields as [useInterlude](./use-interlude.md), for the first cycle only: the page load. It follows the curtain until it's idle for the first time, then stays as that cycle ended, whatever `cover()` does next.

```ts
useInterludeOnce(): InterludeTimeline
```

It takes no arguments.

## Returns

The same fields as [useInterlude](./use-interlude.md#returns): `status`, `cycle`, `isIdle`, `isEntering`, `isCovered`, `isLeaving`, `isReady`, `cover` and `uncover`.

| Moment               | `useInterlude` | `useInterludeOnce` |
| -------------------- | -------------- | ------------------ |
| first cycle          | follows it     | follows it         |
| the first leave ends | `isIdle`       | `isIdle`           |
| any later `cover()`  | follows it     | stays `isIdle`     |

## Behavior

- Throws `"useInterludeOnce must be used inside an Interlude."` outside an `Interlude`.
- Every field describes the first cycle: after it, `status` stays `"idle"`, `isIdle` and `isReady` stay `true`, the other flags `false`, and `cycle` keeps the value it had.
- With `initialStatus="idle"` there is no first cycle to wait for: it's idle and ready from the start, with `cycle` at 0.
- `cover` and `uncover` are the same as in `useInterlude`: actions, not state.
- A component that reads only `useInterludeOnce` stops re-rendering once the first cycle ends.
- For what must react to every navigation, a video, a timer, the curtain itself, use `useInterlude`.

## Example

Animations that play once, as the page first shows, and stay put on later navigations:

```tsx
const Reveal = ({ children }: { children: ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { isIdle } = useInterludeOnce();

  return (
    <motion.div ref={ref} animate={isInView && isIdle ? "visible" : "hidden"}>
      {children}
    </motion.div>
  );
};
```

Start them while the curtain leaves instead, with `isLeaving || isIdle`.
