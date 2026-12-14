# useInterlude

Reads the state of the nearest `Interlude`, and covers or uncovers the page. It follows the curtain in every cycle: each `cover()` starts it over.

```ts
useInterlude(): InterludeTimeline
```

It takes no arguments.

## Returns

| Field        | Type                  |                                                    |
| ------------ | --------------------- | -------------------------------------------------- |
| `status`     | `InterludeStatus`     | `"idle"`, `"entering"`, `"covered"` or `"leaving"` |
| `cycle`      | `number`              | how many times the curtain has covered the page    |
| `isIdle`     | `boolean`             | `status` is `"idle"`: nothing covers the page      |
| `isEntering` | `boolean`             | the curtain plays its entrance                     |
| `isCovered`  | `boolean`             | the page is covered                                |
| `isLeaving`  | `boolean`             | the curtain plays its exit                         |
| `isReady`    | `boolean`             | the curtain is free to leave in this cycle         |
| `cover`      | `() => Promise<void>` | covers the page, resolves once it's covered        |
| `uncover`    | `() => Promise<void>` | lets the curtain leave, resolves once it's idle    |

`InterludeTimeline` isn't exported: destructure the fields you need. For what happens only the first time, the page load, use [useInterludeOnce](./use-interlude-once.md): the same fields, frozen once the first cycle ends.

## Behavior

- Throws `"useInterlude must be used inside an Interlude."` outside an `Interlude`.
- `cover()` keeps the curtain on the page until `uncover()` is called, whatever `hold` and `until` say.
- After `uncover()`, the curtain leaves once it is covered, `hold` has passed since it became covered, and `until` has settled, if it hadn't yet.
- Calling `cover()` while the curtain is leaving turns it around: it enters again.
- `cover()` resolves at once, on the next render, when the page is already covered.
- A pending `uncover()` resolves only when the curtain reaches `idle`: a `cover()` in between keeps it waiting until the curtain leaves after the next `uncover()`.
- Both promises resolve at once if `Interlude` unmounts, so an `await` never hangs.
- `cover` and `uncover` keep the same identity for the life of the `Interlude`.
- `cycle` starts at 1 with `initialStatus="covered"`, the page load, and at 0 with `initialStatus="idle"`. Every `cover()` from `idle` or `leaving` adds one.
- `isReady` turns `false` on every `cover()`. It turns `true` when `until` settles, resolved or rejected, even while `hold` is still running. Once `until` has settled, in the next cycles it turns `true` as soon as the curtain is covered and `uncover()` has been called. With `initialStatus="idle"` it's `true` from the start.
- `status` is there for variants keyed by status, `animate={status}`; the flags read better in conditions.
- To pause what shouldn't run under the curtain, a video, an autoplay, a timer: `!isIdle`. To replay the page's animations after every `cover()`: `animate={isLeaving || isIdle}`.

## Example

```tsx
const NavLink = ({ to, children }: { to: string; children: ReactNode }) => {
  const { cover, uncover } = useInterlude();

  const navigate = async () => {
    await cover();
    await router.navigate(to);
    await uncover();
  };

  return <button onClick={navigate}>{children}</button>;
};
```
