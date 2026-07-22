import { useTasks } from '../hooks/useTasks'
import { FILTERS } from '../utils/taskUtils'
import TaskForm from './TaskForm'
import TaskFilter from './TaskFilter'
import TaskList from './TaskList'

export default function TaskManager() {
  const {
    tasks,
    filteredTasks,
    filter,
    setFilter,
    activeCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  } = useTasks()

  const completedCount = tasks.length - activeCount
  const showClearCompleted = completedCount > 0

  return (
    <div className="task-manager">
      <header className="task-manager__header">
        <h1 className="task-manager__title">Task Manager</h1>
        <p className="task-manager__subtitle">Stay organized and productive</p>
      </header>

      <main className="task-manager__main">
        <TaskForm onAdd={addTask} />

        {tasks.length > 0 && (
          <TaskFilter
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            totalCount={tasks.length}
          />
        )}

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

        {showClearCompleted && filter !== FILTERS.ACTIVE && (
          <div className="task-manager__footer">
            <button
              type="button"
              className="task-manager__clear"
              onClick={clearCompleted}
              aria-label={`Clear ${completedCount} completed ${completedCount === 1 ? 'task' : 'tasks'}`}
            >
              Clear completed ({completedCount})
            </button>
          </div>
        )}
      </main>

      {tasks.length > 0 && (
        <footer className="task-manager__meta" aria-live="polite">
          <p>{tasks.length} total · {activeCount} active · {completedCount} done</p>
        </footer>
      )}
    </div>
  )
}
