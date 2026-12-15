# Migrating Semantic-UI-React to React 19

This guide lists every change needed to make `semantic-ui-react` work with React 19. It keeps
support for React 17 and 18.

The analysis covers `src/`, `test/`, the build config and the third-party runtime dependencies
(`react-popper`, `@fluentui/react-component-event-listener`, `@semantic-ui-react/event-stack`,
`react-is`).

---

## Summary

| # | Area | Severity | Files |
|---|------|----------|-------|
| 1 | Peer and dependency ranges exclude React 19 | Blocker (install) | `package.json` |
| 2 | `element.ref` was removed in React 19 | Blocker (runtime, silent) | `useTrigger.js`, `usePortalElement.js`, `Input.js` |
| 3 | `react-is` ≤ 18 does not recognize React 19 elements | Blocker (runtime, silent) | `usePortalElement.js`, `validateTrigger.js` |
| 4 | Test tooling only supports React ≤ 17 | Blocker (CI) | `package.json`, `test/**` |
| 5 | TypeScript typings use APIs removed from `@types/react` 19 | Blocker (types) | `src/generic.d.ts`, `package.json` |
| 6 | `propTypes` are no longer checked by React | Behavior change | all components |
| 7 | Class `defaultProps` | Still supported (optional cleanup) | `Transition.js` |
| 8 | Classic JSX runtime | Optional / recommended | `.babel-preset.js`, `vitest.config.mjs`, `tsconfig.json` |

APIs that React 19 removed and that are **not** used in `src/` (no action needed):
`findDOMNode`, `ReactDOM.render`/`hydrate`, `unmountComponentAtNode`, `react-dom/test-utils`,
string refs, legacy context (`contextTypes`/`getChildContext`), `createFactory`,
`UNSAFE_*`/`componentWill*` lifecycles, and the global `JSX` namespace in the `.d.ts` files.
`createPortal`, `forwardRef`, `cloneElement` and class components still work in React 19.

---

## Step 0 – Create a branch and get a baseline

```bash
git checkout -b feature/react-19
yarn install
yarn test        # record the current pass/fail baseline
yarn tsd:test
yarn lint
```

---

## Step 1 – Update `package.json`

### 1.1 Peer dependencies

```jsonc
"peerDependencies": {
  "react": "^17.0.0 || ^18.0.0 || ^19.0.0",
  "react-dom": "^17.0.0 || ^18.0.0 || ^19.0.0"
}
```

> Keep `^16.8.0` in the range only if you skip the JSX-runtime change in Step 8. The automatic
> JSX runtime needs `react/jsx-runtime`, which exists from React 16.14 / 17.

### 1.2 Runtime dependencies

```jsonc
"react-is": "^16.8.6 || ^17.0.0 || ^18.0.0 || ^19.0.0"
```

After Step 3, `react-is` is only used for `isValidElementType()` in `src/lib/factories.js`. That
check only looks at component **types**, and the `forwardRef` and `memo` symbols are the same in
every React version, so any `react-is` version works there.

### 1.3 Dev dependencies

```jsonc
"react": "^19.0.0",
"react-dom": "^19.0.0",
"@types/react": "^19.0.0",
"@types/react-dom": "^19.0.0",
"@testing-library/react": "^16.0.0",
"@testing-library/dom": "^10.0.0",
"typescript": "^5.0.0"
```

Remove (or update to 19) the pinned `resolutions`:

```jsonc
"resolutions": {
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-is": "^19.0.0"
}
```

### 1.4 Third-party packages that declare React ≤ 18 as their peer range

| Package | Version | Peer range | Incompatible code found |
|---------|---------|------------|--------------------------|
| `react-popper` | 2.3.0 | `^16.8 \|\| ^17 \|\| ^18` | none |
| `@fluentui/react-component-event-listener` | 0.63.0 | `^16.8 \|\| ^17 \|\| ^18` | none (`EventListener.defaultProps = { capture: false }` on a function component is ignored in 19, and `undefined` acts the same as `false`) |
| `@semantic-ui-react/event-stack` | 3.1.3 | `^16 \|\| ^17 \|\| ^18` | none (class component, so `defaultProps` still works) |

These packages work at runtime, but their peer ranges cause install warnings or errors (npm ≥ 7
gives `ERESOLVE`). You have two options:

- **Short term:** consumers use `overrides` (npm) or `resolutions` (yarn), or install with
  `--legacy-peer-deps`. Mention this in the README.
- **Long term (recommended):** remove these dependencies.
  - Replace `@semantic-ui-react/event-stack` and `@fluentui/react-component-event-listener` with
    a small `useEventListener` hook in `src/lib/hooks`.
  - Replace `react-popper` with `@floating-ui/react`, which officially supports React 19. Popup is
    the only consumer.

---

## Step 2 – Stop reading `element.ref` (runtime blocker)

In React 19, `ref` is a normal prop, so it lives at `element.props.ref`. Reading `element.ref`
logs a `console.error` in development and returns `undefined` in production. As a result, the
user's own ref on a `trigger` or a portal child is silently dropped.

### 2.1 Add a helper

Create `src/lib/getElementRef.js`:

```js
import * as React from 'react'

/**
 * Returns the `ref` of a React element in a way that works for React 16–19.
 * React 19 stores the ref in `element.props.ref` and `element.ref` is deprecated.
 *
 * @param {React.ReactNode} element
 * @return {React.Ref|undefined}
 */
export default function getElementRef(element) {
  if (!React.isValidElement(element)) return undefined

  // React 19+
  if (element.props && Object.prototype.hasOwnProperty.call(element.props, 'ref')) {
    return element.props.ref
  }

  // React ≤ 18
  return element.ref
}
```

> The `hasOwnProperty` check matters. On React 19, `props.ref` exists whenever a ref was passed,
> so the code never falls through to the deprecated `element.ref` getter (which would log the
> warning).

Export it from `src/lib/index.js`:

```js
export getElementRef from './getElementRef'
```

### 2.2 Replace the three call sites

`src/addons/Portal/utils/useTrigger.js`

```diff
-import { useMergedRefs } from '../../../lib'
+import { getElementRef, useMergedRefs } from '../../../lib'
 ...
-  const ref = useMergedRefs(trigger?.ref, triggerRef)
+  const ref = useMergedRefs(getElementRef(trigger), triggerRef)
```

`src/addons/Portal/usePortalElement.js`

```diff
-import { useMergedRefs } from '../../lib'
+import { getElementRef, useMergedRefs } from '../../lib'
 ...
-  const ref = useMergedRefs(node.ref, userRef)
+  const ref = useMergedRefs(getElementRef(node), userRef)
```

`src/elements/Input/Input.js` (children branch)

```diff
         return React.cloneElement(child, {
           ...htmlInputProps,
           ...child.props,
           ref: (c) => {
-            setRef(child.ref, c)
+            setRef(getElementRef(child), c)
             setRef(ref, c)
           },
         })
```

Search again to confirm nothing else reads it:

```bash
grep -rnE "[a-zA-Z_]\??\.ref\b" src --include='*.js' | grep -v "this\.ref\|Ref\.current"
```

---

## Step 3 – Stop using `react-is` for element checks (runtime blocker)

React 19 changed the element symbol from `Symbol.for('react.element')` to
`Symbol.for('react.transitional.element')`. `react-is` ≤ 18 does not know the new symbol, so
`isForwardRef(element)` and `isFragment(element)` always return `false` for React 19 elements.
If the app installs a `react-is` version that doesn't match its React major, those checks are
wrong.

Compare `element.type` directly instead. This works in every React version.

### 3.1 `src/addons/Portal/usePortalElement.js`

```diff
 import * as React from 'react'
-import ReactIs from 'react-is'

 import { getElementRef, useMergedRefs } from '../../lib'

+const REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref')
+
 export default function usePortalElement(node, userRef) {
   const ref = useMergedRefs(getElementRef(node), userRef)

   if (React.isValidElement(node)) {
-    if (ReactIs.isForwardRef(node)) {
+    if (node.type?.$$typeof === REACT_FORWARD_REF_TYPE) {
       return React.cloneElement(node, { ref })
     }
```

### 3.2 `src/addons/Portal/utils/validateTrigger.js`

```diff
 import * as React from 'react'
-import * as ReactIs from 'react-is'

 export default function validateTrigger(element) {
   React.Children.only(element)

-  if (ReactIs.isFragment(element)) {
+  if (element.type === React.Fragment) {
     throw new Error('An "React.Fragment" cannot be used as a `trigger`.')
   }
 }
```

### 3.3 Remaining `react-is` usages (no change needed)

- `src/lib/factories.js` → `ReactIs.isValidElementType(Component)` checks types, not elements.
- `test/utils/getComponentName.js` and `test/utils/getComponentProps.js` compare
  `Component.$$typeof` with `ReactIs.Memo`/`ReactIs.ForwardRef`. These symbols did not change.

---

## Step 4 – Update the test tooling

### 4.1 Testing Library

`@testing-library/react@12` calls `ReactDOM.render`, which React 19 removed. Upgrade to
`@testing-library/react@^16` and add `@testing-library/dom` as an explicit dev dependency.

The `render`, `fireEvent`, `waitFor` and `act` imports used in `test/**` have the same API, so no
import changes are needed.

### 4.2 Concurrent rendering

RTL 16 renders through `createRoot`. Updates are batched and scheduled, so:

- State changes triggered outside React event handlers (timers, `requestAnimationFrame`, native
  `dispatchEvent`) must be wrapped in `act(...)` or asserted with `await waitFor(...)`.
- Tests that read the DOM right after `vi.advanceTimersByTime()` may need an `act()` wrapper.

Likely suites to look at: `Modal`, `Portal`, `TransitionablePortal`, `Transition`, `Popup`,
`Dropdown`, `Search`, `Sticky`, `Visibility`-like code that uses `requestAnimationFrame`.

### 4.3 Console guard in `test/setup.js`

The setup throws on any `console.*` call. That is useful here, because React 19 reports these as
`console.error`/`console.warn`:

- `Accessing element.ref was removed in React 19` → fixed by Step 2.
- `act(...)` warnings → fix as described in 4.2.

### 4.4 `propTypes` warnings are gone

React 19 no longer calls `checkPropTypes`, so you no longer get `Warning: Failed prop type`.

- Tests that **expect** a prop-type warning will now fail. Rewrite them to call the validator
  directly (as `customPropTypes` tests do) or remove them.
- `consoleUtil.disableOnce()` calls that only silenced prop-type warnings become no-ops. They do
  no harm, but you can clean them up.
- `ModernAutoControlledComponent` reads `this.constructor.propTypes` itself, so its dev warnings
  (missing `propTypes` for auto-controlled props) **still work**.

### 4.5 Optional: test against multiple React versions in CI

```yaml
strategy:
  matrix:
    react: [18, 19]
steps:
  - run: yarn add -D react@${{ matrix.react }} react-dom@${{ matrix.react }} react-is@${{ matrix.react }}
  - run: yarn test
```

(RTL 16 supports React 18 and 19. To test React 17, use RTL 12 in a separate job.)

---

## Step 5 – TypeScript typings

### 5.1 Remove `React.ReactNodeArray`

`@types/react` 19 removed `ReactNodeArray`. In `src/generic.d.ts`:

```diff
-  children?: React.ReactNode | React.ReactNodeArray,
+  children?: React.ReactNode,
```

(`ReactNode` already includes `Iterable<ReactNode>`.)

### 5.2 Other `@types/react` 19 changes to check

Run `yarn tsd:test` and fix any errors. Typical ones:

| Removed / changed in `@types/react` 19 | Replacement |
|---|---|
| Global `JSX` namespace | `React.JSX` (not used in `src/**/*.d.ts` today) |
| `ReactChild`, `ReactText`, `ReactFragment` | `ReactElement \| string \| number`, `Iterable<ReactNode>` |
| `useRef()` without an argument | `useRef<T>(null)` / `useRef<T>(undefined)` (check `test/typings.tsx`) |
| `RefObject<T>.current` is now `T` (not `T \| null`) | use `RefObject<T \| null>` where `null` is possible |
| `element.props` is `unknown` for `ReactElement` without generics | keep `ReactElement<any>` (already used) |

`React.FC`, `React.RefObject<HTMLElement>` and `React.ReactElement<any>` are still valid.

### 5.3 TypeScript version

`@types/react` 19 needs a newer TypeScript than the current `^4.5.5`. Upgrade to `typescript@^5`.
The old `@typescript-eslint/*@3` cannot parse TS 5 syntax, so upgrade those too (to at least `^6`).

---

## Step 6 – `propTypes` (behavior change, no code change required)

- React 19 ignores `Component.propTypes`. Nothing breaks, but consumers no longer get dev
  warnings for invalid props.
- The build already wraps `propTypes` with `transform-react-remove-prop-types` (`mode: 'wrap'`),
  so production bundles are unaffected.
- `Select.js` reads `Dropdown.Item.propTypes` to build its own `propTypes`. That still works
  because these are plain static objects.
- Long term: rely on the TypeScript definitions (`*.d.ts`) as the source of truth for props.

---

## Step 7 – `defaultProps` (optional cleanup)

- React 19 ignores `defaultProps` on **function** components. None of the function components in
  `src/` use it (the `defaultProps` matches in `src/` are options of the shorthand factory
  `X.create(val, { defaultProps })`, not React `defaultProps`).
- `Transition.defaultProps` is on a **class** component, which React 19 still supports.
  Optionally convert it to a static class field to be ready for later versions:

```diff
 export default class Transition extends React.Component {
   static Group = TransitionGroup
+
+  static defaultProps = {
+    animation: 'fade',
+    duration: 500,
+    visible: true,
+    mountOnShow: true,
+    transitionOnMount: false,
+    unmountOnHide: false,
+  }
 ...
-Transition.defaultProps = {
-  animation: 'fade',
-  ...
-}
```

> `isConformant` asserts `Component.defaultProps` is `undefined` only for conformant (function)
> components, so this does not affect those tests.

---

## Step 8 – Automatic JSX runtime (recommended)

React 19 is optimized for the automatic JSX runtime (`react/jsx-runtime`). The classic
`React.createElement` runtime still works. Babel only adds `__self`/`__source` (which cause
React 19's "outdated JSX transform" warning) when `development: true`, and the current config
doesn't set that.

To switch:

`.babel-preset.js`

```diff
-    '@babel/react',
+    ['@babel/react', { runtime: 'automatic' }],
```

`vitest.config.mjs`

```diff
-      presets: ['@babel/preset-react'],
+      presets: [['@babel/preset-react', { runtime: 'automatic' }]],
```

`tsconfig.json`

```diff
-    "jsx": "react",
+    "jsx": "react-jsx",
```

`.eslintrc`: turn off `react/react-in-jsx-scope` and `react/jsx-uses-react` (or extend
`plugin:react/jsx-runtime`).

> This drops support for React < 16.14 (see Step 1.1).

---

## Step 9 – Verify

```bash
yarn install
yarn lint
yarn tsd:test
yarn test
yarn build
```

Manually smoke-test in a React 19 app (for example Vite + `react@19`), with `<StrictMode>` on:

- [ ] `Popup` with a `trigger` that has its own `ref` → the user ref is populated and positioning works.
- [ ] `Modal` / `Portal` / `TransitionablePortal` open and close, including close on outside click and `Esc`.
- [ ] `Portal` whose child is a `forwardRef` component → no extra `<div data-suir-portal>` wrapper.
- [ ] `Portal trigger={<></>}` → throws the "Fragment cannot be used as a trigger" error.
- [ ] `<Input><input ref={myRef} /></Input>` → `myRef.current` is the `<input>`.
- [ ] `Dropdown` (search, multiple, keyboard navigation), `Search`, `Sidebar`, `Sticky`.
- [ ] `Transition` / `Transition.Group` animations.
- [ ] No `element.ref`, `act` or `defaultProps` warnings in the browser console.

---

## Step 10 – Release

- Bump the version (e.g. `3.0.0-beta.3`, or a new minor if you ship it as non-breaking).
- Changelog / README:
  - "Supports React 17, 18 and 19."
  - React 19 no longer validates `propTypes`; use the TypeScript types.
  - If `react-popper` and the event-listener packages are still present: tell npm users to add
    `overrides` (or use `--legacy-peer-deps`) until those packages are replaced.
