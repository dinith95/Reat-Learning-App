import { useState } from 'react'
import '../03-state-vs-props/StateVsPropsLesson.css' // reuses lesson 3's layout styles

// Demo 1: which components does React call again? Watch the browser console.
function Parent() {
  const [count, setCount] = useState(0)
  console.log('render: Parent, count =', count)

  return (
    <div className="lesson-row">
      <button type="button" className="counter" onClick={() => setCount(count + 1)}>
        Parent: {count}
      </button>
      <Child />
    </div>
  )
}

function Child() {
  // Takes no props, but still runs every time Parent does.
  console.log('render: Child')
  return <span>Child (inside Parent)</span>
}

function Sibling() {
  // Not inside Parent, so Parent's state never makes this run.
  console.log('render: Sibling')
  return <p>Sibling (outside Parent)</p>
}

// Demo 2: each render has its own fixed `count`.
function Snapshot() {
  const [count, setCount] = useState(0)
  const [seen, setSeen] = useState('nothing yet')

  function handleClick() {
    setCount(count + 1) // asks for a new render; does not change `count` here
    setSeen(count) // so this still reads the old value
  }

  return (
    <div className="lesson-row">
      <button type="button" className="counter" onClick={handleClick}>
        Count: {count}
      </button>
      <span>Handler saw: {seen}</span>
    </div>
  )
}

// Demo 3: when does React keep a DOM node, and when does it build a new one?
function KeepOrReplace() {
  const [renders, setRenders] = useState(0)
  const [useSection, setUseSection] = useState(false)

  const content = (
    <>
      <input placeholder="Type something here" />
      <button type="button" className="counter" onClick={() => setRenders(renders + 1)}>
        Re-render ({renders})
      </button>
      <button type="button" className="counter" onClick={() => setUseSection(!useSection)}>
        Switch wrapper tag
      </button>
    </>
  )

  // Different tag in the same place: React throws away everything inside it.
  if (useSection) {
    return <section className="lesson-row">{content}</section>
  }
  return <div className="lesson-row">{content}</div>
}

function RenderingLesson() {
  return (
    <section className="lesson">
      <h2>Lesson 4: Rendering</h2>

      <h3>1. Who re-renders? (open the console)</h3>
      <Parent />
      <Sibling />

      <h3>2. Each render is a snapshot</h3>
      <Snapshot />

      <h3>3. Keep or replace the DOM</h3>
      <KeepOrReplace />
    </section>
  )
}

export default RenderingLesson
