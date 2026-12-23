# React rendering: short notes

**Rendering is React calling your component function** to find out what the UI should look like. It is not the same as changing the page.

Live demos: [RenderingLesson.jsx](./RenderingLesson.jsx)

## The cycle

[Trigger → render → commit](https://react.dev/learn/render-and-commit):

1. **Trigger**: the first page load, or a state setter.
2. **Render**: React calls the components. Their JSX produces new objects, which React compares with the previous ones. All of this happens in memory.
3. **Commit**: React applies only the differences to the real DOM.

| Term | What it is |
| --- | --- |
| Virtual DOM | The tree of plain objects that rendering produces |
| Reconciliation | Comparing the **new** virtual DOM with the **previous** one (not with the real DOM) |
| Commit | Applying the differences to the page |

## Who re-renders?

A state change re-renders **the component that owns the state, plus everything inside it**. It never goes up to parents or across to siblings.

- Children re-render even if their props did not change, or they have none.
- What matters is where the **state** lives, not where the button is on the page.
- Exceptions: `React.memo` can skip a child whose props are unchanged, and components passed in as `children` are skipped when only the wrapper's own state changes.

**Rule of thumb:** keep state as low as possible. Moving a counter and its `useState` out of `App` into its own `<CountButton />` stops the rest of the app re-rendering on each click.

## Re-rendered does not mean the DOM changed

If a component returns the same output as last time, its DOM is left alone.

| To see | Look in |
| --- | --- |
| Which components rendered | Console, with a `console.log` in the component |
| What changed in the DOM | Elements tab, where changed nodes flash |

In development, [`<StrictMode>`](https://react.dev/reference/react/StrictMode) renders components twice, so each log appears twice. Production does not do this.

## Each render is a snapshot

[State is fixed within a render](https://react.dev/learn/state-as-a-snapshot). The setter requests a new render; it does not change the current variable.

```jsx
// count is 5
setCount(count + 1)
console.log(count) // 5, but the page will show 6
```

Need the new value straight away? Store it first: `const next = count + 1`.

## Keep or replace

React compares the element types at [the same position in the tree](https://react.dev/learn/preserving-and-resetting-state):

| At the same position | React does | State and typed text |
| --- | --- | --- |
| Same type (`div` → `div`, even with a new `className`) | Keeps the node, updates what changed | Kept |
| Different type (`div` → `section`, `Child` → `Sibling`) | Removes it and everything inside, builds new | Lost |

**Re-rendering alone never resets anything.** State is lost only when React removes the element.

## Gotchas

- **"Too many re-renders"**: `onClick={setCount(count + 1)}` sets state during render. Pass a function: `onClick={() => setCount(count + 1)}`.
- **Component defined inside a component**: it is a new type on every render, so its state is wiped each time. Define components at the top level of the file.
- **Side effects during render**: React may call a component more often than you expect. Do that work in event handlers instead.
- **Trying to stop every re-render**: they are usually cheap. Optimise only when something is actually slow.
