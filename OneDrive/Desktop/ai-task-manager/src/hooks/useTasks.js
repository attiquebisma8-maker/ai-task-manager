import { useState, useMemo, useCallback, useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'
import {
  createTask,
  filterTasks,
  sanitizeTasks,
  countActiveTasks,
  FILTERS,
} from '../utils/taskUtils'

const STORAGE_KEY = 'task-manager-tasks'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, [])
  const [filter, setFilter] = useState(FILTERS.ALL)

  // Repair corrupted or outdated localStorage data once on mount
  useEffect(() => {
    setTasks((prev) => {
      const sanitized = sanitizeTasks(prev)
      return sanitized.length === prev.length ? prev : sanitized
    })
  }, [setTasks])

  const safeTasks = useMemo(() => sanitizeTasks(tasks), [tasks])

  const filteredTasks = useMemo(
    () => filterTasks(safeTasks, filter),
    [safeTasks, filter],
  )

  const activeCount = useMemo(() => countActiveTasks(safeTasks), [safeTasks])

  const addTask = useCallback((text) => {
    const trimmed = text.trim()
    if (!trimmed) return false

    setTasks((prev) => [...sanitizeTasks(prev), createTask(trimmed)])
    return true
  }, [setTasks])

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      sanitizeTasks(prev).map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }, [setTasks])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => sanitizeTasks(prev).filter((task) => task.id !== id))
  }, [setTasks])

  const clearCompleted = useCallback(() => {
    setTasks((prev) => sanitizeTasks(prev).filter((task) => !task.completed))
  }, [setTasks])

  return {
    tasks: safeTasks,
    filteredTasks,
    filter,
    setFilter,
    activeCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  }
}
