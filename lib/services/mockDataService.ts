import { Task } from '@/types'
import { MOCK_PEOPLE } from '@/lib/constants'

/**
 * Shared mock data service
 * Eliminates duplication between API routes
 * In a real app, this would be replaced with a database
 */
class MockDataService {
  private static instance: MockDataService
  private tasks: Task[] = [
    { 
      id: 1, 
      title: 'Complete project setup', 
      status: 'todo', 
      completed: false, 
      createdAt: '2024-01-01',
      assignedTo: MOCK_PEOPLE[0]
    },
    { 
      id: 2, 
      title: 'Implement user authentication', 
      status: 'in-progress', 
      completed: false, 
      createdAt: '2024-01-02',
      assignedTo: MOCK_PEOPLE[1]
    },
    { 
      id: 3, 
      title: 'Deploy to production', 
      status: 'done', 
      completed: true, 
      createdAt: '2024-01-03',
      assignedTo: MOCK_PEOPLE[2]
    },
  ]

  static getInstance(): MockDataService {
    if (!MockDataService.instance) {
      MockDataService.instance = new MockDataService()
    }
    return MockDataService.instance
  }

  getAllTasks(): Task[] {
    return [...this.tasks]
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id)
  }

  createTask(task: Omit<Task, 'id'>): Task {
    const newTask: Task = {
      ...task,
      id: Math.max(...this.tasks.map(t => t.id), 0) + 1,
    }
    this.tasks.push(newTask)
    return newTask
  }

  updateTask(id: number, updates: Partial<Task>): Task | null {
    const index = this.tasks.findIndex(task => task.id === id)
    if (index === -1) return null

    this.tasks[index] = { ...this.tasks[index], ...updates }
    return this.tasks[index]
  }

  deleteTask(id: number): Task | null {
    const index = this.tasks.findIndex(task => task.id === id)
    if (index === -1) return null

    const [deletedTask] = this.tasks.splice(index, 1)
    return deletedTask
  }
}

export const mockDataService = MockDataService.getInstance() 