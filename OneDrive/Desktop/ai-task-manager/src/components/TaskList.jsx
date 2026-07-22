import TaskItem from './TaskItem'

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  if (tasks.length === 0) {
    const emptyMessages = {
      all: 'No tasks yet. Add one above to get started!',
      active: 'No active tasks. You are all caught up!',
      completed: 'No completed tasks yet.',
    }

    return (
      <p className="task-list__empty" role="status">
        {emptyMessages[filter] ?? emptyMessages.all}
      </p>
    )
  }

  return (
    <ul className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
