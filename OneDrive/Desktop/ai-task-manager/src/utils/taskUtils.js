export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
}

export function createTask(text) {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  }
}

export function isValidTask(task) {
  return (
    task &&
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    typeof task.text === 'string' &&
    typeof task.completed === 'boolean'
  )
}

export function sanitizeTasks(tasks) {
  if (!Array.isArray(tasks)) return []
  return tasks.filter(isValidTask)
}

export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
}

export function filterTasks(tasks, filter) {
  const sorted = sortTasks(tasks)
  switch (filter) {
    case FILTERS.ACTIVE:
      return sorted.filter((task) => !task.completed)
    case FILTERS.COMPLETED:
      return sorted.filter((task) => task.completed)
    default:
      return sorted
  }
}

export function countActiveTasks(tasks) {
  return tasks.filter((task) => !task.completed).length
}
