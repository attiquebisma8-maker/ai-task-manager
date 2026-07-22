import { FILTERS } from '../utils/taskUtils'

const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.ACTIVE, label: 'Active' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
]

export default function TaskFilter({ filter, onFilterChange, activeCount, totalCount }) {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks">
      {FILTER_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={`task-filter__btn${filter === value ? ' task-filter__btn--active' : ''}`}
          onClick={() => onFilterChange(value)}
          aria-pressed={filter === value}
        >
          {label}
        </button>
      ))}
      <p className="task-filter__count" aria-live="polite" aria-atomic="true">
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
        <span className="visually-hidden"> out of {totalCount} total</span>
      </p>
    </div>
  )
}
