# useInterlude

Reads the state of the nearest `Interlude`, and covers or uncovers the page. It follows the curtain in every cycle: each `cover()` starts it over.

```ts
useInterlude();
```

| Field        | Type                  |                                                       |
| ------------ | --------------------- | ----------------------------------------------------- |
| `status`     | `InterludeStatus`     | `"idle"`, `"entering"`, `"covered"` or `"leaving"`    |
| `cycle`      | `number`              | how many times the curtain has covered the page       |
| `isIdle`     | `boolean`             | no curtain on the page                                |
| `isEntering` | `boolean`             | the curtain plays its entrance                        |
| `isCovered`  | `boolean`             | the page is covered                                   |
| `isLeaving`  | `boolean`             | the curtain plays its exit                            |
| `isReady`    | `boolean`             | the curtain is free to leave in this cycle            |
| `cover`      | `() => Promise<void>` | covers the page, resolves once it's covered           |
| `uncover`    | `() => Promise<void>` | lets the curtain leave, resolves once it's idle       |

For what happens only the first time, the page load, use [useInterludeOnce](./use-interlude-once.md): the same fields, frozen once the first cycle ends.

## Behavior

- Throws outside an `Interlude`.
- `cover()` keeps the curtain on the page until `uncover()` is called, whatever `hold` and `until` say.
- `uncover()` runs `hold`, and `until` if it hasn't settled yet, before the curtain leaves.
- Calling `cover()` while the curtain is leaving turns it around: it enters again.
- Both promises resolve at once if `Interlude` unmounts, so an `await` never hangs.
- `cycle` starts at 1 with `initialStatus="covered"`, the page load, and at 0 with `initialStatus="idle"`. Every `cover()` from `idle` or `leaving` adds one.
- `isReady` turns `false` on every `cover()`. It turns `true` when `until` settles, resolved or rejected, even while `hold` is still running; once `until` has settled, in the next cycles as soon as the curtain is free to leave. With `initialStatus="idle"` it's `true` from the start.
- `status` is there for variants keyed by status, `animate={status}`; the flags read better in conditions.
- To pause what shouldn't run under the curtain, a video, an autoplay, a timer: `!isIdle`. To replay the page's animations after every `cover()`: `animate={isLeaving || isIdle}`.

## Example

```tsx
const { cover, uncover } = useInterlude();

const navigate = async (to: string) => {
  await cover();
  router.navigate(to);
  await uncover();
};
```
