import { Task, TaskStatus } from '@/types'

/**
 * Filter tasks by status
 */
export function getTasksByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter(task => task.status === status)
}

/**
 * Count tasks by status
 */
export function getTaskCountByStatus(tasks: Task[], status: TaskStatus): number {
  return getTasksByStatus(tasks, status).length
}

/**
 * Get task statistics
 */
export function getTaskStatistics(tasks: Task[]) {
  const total = tasks.length
  const completed = getTaskCountByStatus(tasks, 'done')
  const inProgress = getTaskCountByStatus(tasks, 'in-progress')
  const todo = getTaskCountByStatus(tasks, 'todo')
  
  return {
    total,
    completed,
    inProgress,
    todo,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
  }
}

/**
 * Sort tasks by creation date (newest first)
 */
export function sortTasksByDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

/**
 * Format task creation date
 */
export function formatTaskDate(dateString: string): string {
  try {
    return new Date(dateString).toLocaleDateString()
  } catch {
    return 'Unknown date'
  }
}

/**
 * Get the first name from a full name
 */
export function getFirstName(fullName: string): string {
  return fullName.split(' ')[0]
}

/**
 * Check if task is overdue (for future enhancement)
 */
export function isTaskOverdue(task: Task, dueDateField?: string): boolean {
  // This is a placeholder for future due date functionality
  return false
}

/**
 * Generate unique task ID (for client-side temporary IDs)
 */
export function generateTempTaskId(): number {
  return Date.now() + Math.random()
} 