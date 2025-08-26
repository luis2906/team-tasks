// Person/User types
export interface Person {
  id: number
  name: string
  email: string
  avatar?: string
}

// Task related types
export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: number
  title: string
  status: TaskStatus
  completed: boolean
  createdAt: string
  assignedTo?: Person
}

export interface CreateTaskRequest {
  title: string
  status?: TaskStatus
  assignedToId?: number
}

export interface UpdateTaskRequest {
  title?: string
  completed?: boolean
  status?: TaskStatus
  assignedToId?: number
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// User types (for future auth implementation)
export interface User {
  id: number
  email: string
  name: string
  createdAt: string
}

// Component prop types
export interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, title: string) => void
} 