# React Interlude

`react-interlude` helps you coordinate a loading screen in React. It manages when a curtain covers the page and when it can leave, waiting for any data you specify and for a minimum display time. You provide the curtain component and its animation.

Package: [npmjs.com/package/react-interlude](https://www.npmjs.com/package/react-interlude)

Documentation: [dev.robertoattanasio.com/en/react-interlude](https://dev.robertoattanasio.com/en/react-interlude)

## Installation

```sh
npm install react-interlude
```

React 19.2 and React DOM 19.2 are required as peer dependencies.

## Usage

Wrap your app in `Interlude` and pass it a curtain component. In this example, the curtain stays up for at least 800 ms and waits for the page's fonts to load before leaving:

```tsx
import { Interlude } from "react-interlude";

<Interlude curtain={Curtain} hold={800} until={() => document.fonts.ready}>
  <App />
</Interlude>;
```

`Curtain` is a component you write: it receives the current status and calls `done` when its animation ends. See [Curtain](./docs/curtain.md).

## API

- [Interlude](./docs/interlude.md): the provider, its props and when the curtain leaves
- [Curtain](./docs/curtain.md): the component you write, and the props it receives
- [useInterlude](./docs/use-interlude.md): the curtain, in every cycle
- [useInterludeOnce](./docs/use-interlude-once.md): the same, for the first cycle only
- [Lifecycle](./docs/lifecycle.md): statuses, and how the curtain moves between them

Upgrading from 1.x: see the migration table in [CHANGELOG.md](./CHANGELOG.md).

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
