# React Tutoring Lesson Plan

Last updated: 2026-12-23

## How this plan works

Ask for a tip or topic any time ("give me a tip", "next topic", "explain render props"). Each topic is taught with examples and a self-check question, then marked off here.

1. Work through the phases in order. Each builds on the one before.
2. After a topic is taught, tick its checkbox and update the progress tracker.
3. Every tip you ask for gets logged in the Tip log at the end, so nothing is lost.
4. Aim for 2–3 topics a week. Revisit anything marked "Needs review" after a few days.
5. Try each lesson in the `react-playground` Vite app (`src/lessons/`), one folder per lesson.

## Phase 1: Core concepts & keywords

The vocabulary everything else depends on. Finish these before moving to hooks.

- [x] JSX: what it compiles to, expressions vs statements, fragments
- [x] Components: function components, props, children, composition
- [x] State vs props: immutability, lifting state up, one-way data flow
- [x] Rendering: render cycle, re-renders, reconciliation, the virtual DOM
- [ ] Keys: why lists need them, what breaks with index keys
- [ ] Conditional rendering & lists: `&&`, ternaries, `map`
- [ ] Events: synthetic events, handler props, passing arguments
- [ ] Controlled vs uncontrolled inputs

## Phase 2: Hooks in depth

Hooks are where most real-world bugs and interview questions live.

- [ ] `useState`: functional updates, lazy initial state, batching
- [ ] `useEffect`: dependency arrays, cleanup, common mistakes (fetch races, missing deps)
- [ ] `useRef`: DOM refs vs mutable values, why updating a ref doesn't re-render
- [ ] `useContext`: avoiding prop drilling, re-render pitfalls
- [ ] `useMemo` & `useCallback`: referential equality, when memoising is worth it
- [ ] `useReducer`: when it beats `useState`, reducer patterns
- [ ] Custom hooks: extracting reusable logic, rules of hooks
- [ ] `useLayoutEffect`, `useId`, `useSyncExternalStore`: the niche ones

## Phase 3: Design patterns

How experienced React developers structure components and share logic.

- [ ] Composition over inheritance: slots via `children` and props
- [ ] Container / presentational split, and why hooks mostly replaced it
- [ ] Custom-hook pattern: logic extraction as the modern default
- [ ] Compound components: e.g. `<Tabs><Tab/></Tabs>` sharing state via context
- [ ] Render props & higher-order components (HOCs): legacy patterns you'll still meet
- [ ] Controlled component pattern: designing component APIs others configure
- [ ] Provider pattern: context + reducer for app-wide state
- [ ] State machines & reducers: modelling UI states explicitly
- [ ] Error boundaries & Suspense boundaries: where to place them

## Phase 4: Advanced & ecosystem

Topics that come up in production apps and senior-level discussions.

- [ ] Performance: `React.memo`, profiling re-renders, list virtualisation
- [ ] Concurrent features: `useTransition`, `useDeferredValue`, Suspense for data
- [ ] Server components & server rendering: RSC vs SSR vs CSR, hydration (build a small Next.js app here)
- [ ] Data fetching: TanStack Query / SWR patterns, caching, invalidation
- [ ] State management when context isn't enough: Redux Toolkit, Zustand, Jotai
- [ ] Forms at scale: React Hook Form, validation with Zod
- [ ] Routing: React Router / framework routing, loaders, nested routes
- [ ] Testing: React Testing Library philosophy, mocking, testing hooks
- [ ] TypeScript with React: typing props, generics in components, `ComponentProps`

## Progress tracker

Status options: Not started · In progress · Done · Needs review

| Phase | Topics | Status | Completed on |
| --- | --- | --- | --- |
| 1. Core concepts & keywords | 8 | In progress | |
| 2. Hooks in depth | 8 | Not started | |
| 3. Design patterns | 9 | Not started | |
| 4. Advanced & ecosystem | 9 | Not started | |

## Tip log

Newest first.

| Date | Tip / topic | One-line takeaway |
| --- | --- | --- |
| 2026-12-23 | Rendering | Rendering is React calling your component; a state change re-renders that component and its children, then React compares the trees and changes only the DOM that differs |
| 2026-12-23 | State vs props | Props come from the parent, state is owned; only the setter triggers a re-render; replace objects and arrays instead of mutating them, because React compares references; lift shared state to the closest common parent and pass down the value plus a handler |
| 2026-12-23 | Why React must call components | `<Badge />` gives React a description so it can track the component; `Badge()` gives only output, so hooks, re-renders and boundaries break |
| 2026-12-23 | Components & props | A component is a function of one props object; capitalization decides function vs HTML tag; children is just a prop |
| 2026-12-23 | JSX | JSX compiles to function calls, which is why `className`, expression-only `{}`, and the single-root rule exist |

## Tooling notes

- **Vite**: build tool and dev server for the playground; compiles JSX on the fly with hot module replacement. It replaced Create React App, which was deprecated in February 2025.
- **React Developer Tools** (browser extension): inspect the component tree, props, state and hooks.
- **Vite DevTools** (`@vitejs/devtools`, Vite 8.3+): inspect Vite's plugins, file transforms and bundle.
- **Next.js**: React framework with server rendering and file-based routing; save for Phase 4.
