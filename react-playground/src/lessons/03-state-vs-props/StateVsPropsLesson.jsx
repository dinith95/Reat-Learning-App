import { useState } from 'react'
import './StateVsPropsLesson.css'

// Demo 1: each counter OWNS its state. `label` is a prop, `count` is state.
function OwnCounter({ label }) {
  const [count, setCount] = useState(0)

  return (
    <button type="button" className="counter" onClick={() => setCount(count + 1)}>
      {label}: {count}
    </button>
  )
}

// Demo 2: no state here. The parent supplies the value AND the way to change it.
function SharedCounter({ label, count, onIncrement }) {
  return (
    <button type="button" className="counter" onClick={onIncrement}>
      {label}: {count}
    </button>
  )
}

function LiftedCounters() {
  // The state lives in the closest common parent of everything that needs it.
  const [count, setCount] = useState(0)

  function handleIncrement() {
    setCount(count + 1)
  }

  return (
    <div className="lesson-row">
      <SharedCounter label="A" count={count} onIncrement={handleIncrement} />
      <SharedCounter label="B" count={count} onIncrement={handleIncrement} />
      <span>Parent sees: {count}</span>
    </div>
  )
}

// Demo 3: the same update done wrong, then right.
function ProfileLikes() {
  const [profile, setProfile] = useState({ name: 'Vite', likes: 0 })

  function handleMutate() {
    // Broken on purpose: same object, so React sees no change and skips the render.
    // eslint-disable-next-line react-hooks/immutability
    profile.likes = profile.likes + 1
    setProfile(profile)
  }

  function handleReplace() {
    // New object: copy the old fields, then override the one that changes.
    setProfile({ ...profile, likes: profile.likes + 1 })
  }

  return (
    <div className="lesson-row">
      <span>
        {profile.name} has {profile.likes} likes
      </span>
      <button type="button" className="counter" onClick={handleMutate}>
        Mutate (broken)
      </button>
      <button type="button" className="counter" onClick={handleReplace}>
        Replace (works)
      </button>
    </div>
  )
}

function StateVsPropsLesson() {
  return (
    <section className="lesson">
      <h2>Lesson 3: State vs props</h2>

      <h3>1. Each counter owns its state</h3>
      <div className="lesson-row">
        <OwnCounter label="A" />
        <OwnCounter label="B" />
      </div>

      <h3>2. State lifted to the parent</h3>
      <LiftedCounters />

      <h3>3. Mutating vs replacing</h3>
      <ProfileLikes />
    </section>
  )
}

export default StateVsPropsLesson
