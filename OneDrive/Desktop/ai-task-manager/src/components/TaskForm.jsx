import { useState, useRef } from 'react'

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (onAdd(text)) {
      setText('')
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setText('')
      inputRef.current?.blur()
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} aria-label="Add a new task">
      <label htmlFor="task-input" className="visually-hidden">
        Task description
      </label>
      <input
        ref={inputRef}
        id="task-input"
        type="text"
        className="task-form__input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        autoComplete="off"
        maxLength={200}
        aria-describedby="task-input-hint"
      />
      <span id="task-input-hint" className="visually-hidden">
        Press Enter or click Add Task to create a new task. Press Escape to clear.
      </span>
      <button type="submit" className="task-form__submit" disabled={!text.trim()}>
        Add Task
      </button>
    </form>
  )
}
