# Lifecycle

The statuses the curtain goes through, and what moves it from one to the next.

## Statuses

| Status     | The curtain                          |
| ---------- | ------------------------------------ |
| `idle`     | unmounted, or mounted with `persist` |
| `entering` | animating in, until it calls `done`  |
| `covered`  | covering the page                    |
| `leaving`  | animating out, until it calls `done` |

## Transitions

| From       | Event                                                       | To         |
| ---------- | ----------------------------------------------------------- | ---------- |
| `idle`     | `cover()`                                                   | `entering` |
| `entering` | `done`                                                      | `covered`  |
| `covered`  | `hold` and `until` are done, and no `cover()` is holding it | `leaving`  |
| `leaving`  | `done`                                                      | `idle`     |
| `leaving`  | `cover()`                                                   | `entering` |

With `initialStatus="covered"`, the page starts in `covered` and leaves on its own. With reduced motion, `entering` and `leaving` are skipped: `cover()` goes straight to `covered`, and the curtain leaves straight to `idle`.

`cover()` while `entering` or `covered` changes no status: it holds the curtain until `uncover()`.

## Leaving

The curtain leaves when it is `covered`, nothing holds it, and both are done:

- `hold`: the milliseconds since the curtain became `covered`.
- `until`: the promise it returns, called with an `AbortSignal`. It runs until it settles once, then never again.

`isReady` turns `true` as soon as `until` settles, resolved or rejected, even while `hold` is still running. The signal aborts when `cover()` is called again or `Interlude` unmounts, and an aborted `until` runs again the next time the curtain is free to leave.

## First cycle

The first cycle lasts until the curtain is `idle` for the first time. [useInterludeOnce](./use-interlude-once.md) follows it and then stays as it ended; [useInterlude](./use-interlude.md) follows every cycle. With `initialStatus="idle"` the first cycle is already over on mount.
