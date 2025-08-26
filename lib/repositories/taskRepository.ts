import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest, ApiResponse } from '@/types'
import { IApiService, ApiError } from '@/lib/services/apiService'
import { API_ENDPOINTS, ERROR_MESSAGES } from '@/lib/constants'

/**
 * Repository interface for task operations (ISP)
 */
export interface ITaskRepository {
  findAll(): Promise<Task[]>
  findById(id: number): Promise<Task>
  create(request: CreateTaskRequest): Promise<Task>
  update(id: number, request: UpdateTaskRequest): Promise<Task>
  delete(id: number): Promise<boolean>
  updateStatus(id: number, status: TaskStatus): Promise<Task>
  assignPerson(taskId: number, personId: number | null): Promise<Task>
}

/**
 * Concrete implementation of task repository
 * Follows Single Responsibility Principle - only handles task data operations
 */
export class TaskRepository implements ITaskRepository {
  constructor(private apiService: IApiService) {}

  async findAll(): Promise<Task[]> {
    try {
      const response = await this.apiService.get<Task[]>(API_ENDPOINTS.TASKS)
      
      if (!response.success || !response.data) {
        throw new Error(response.error || ERROR_MESSAGES.FETCH_TASKS_FAILED)
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.FETCH_TASKS_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async findById(id: number): Promise<Task> {
    try {
      const response = await this.apiService.get<Task>(API_ENDPOINTS.TASK_BY_ID(id))
      
      if (!response.success || !response.data) {
        throw new Error(response.error || ERROR_MESSAGES.TASK_NOT_FOUND)
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.FETCH_TASKS_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async create(request: CreateTaskRequest): Promise<Task> {
    try {
      const response = await this.apiService.post<Task>(API_ENDPOINTS.TASKS, request)
      
      if (!response.success || !response.data) {
        throw new Error(response.error || ERROR_MESSAGES.CREATE_TASK_FAILED)
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.CREATE_TASK_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async update(id: number, request: UpdateTaskRequest): Promise<Task> {
    try {
      const response = await this.apiService.put<Task>(API_ENDPOINTS.TASK_BY_ID(id), request)
      
      if (!response.success || !response.data) {
        throw new Error(response.error || ERROR_MESSAGES.UPDATE_TASK_FAILED)
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.UPDATE_TASK_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      const response = await this.apiService.delete(API_ENDPOINTS.TASK_BY_ID(id))
      return response.success
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.DELETE_TASK_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async updateStatus(id: number, status: TaskStatus): Promise<Task> {
    return this.update(id, { status })
  }

  async assignPerson(taskId: number, personId: number | null): Promise<Task> {
    return this.update(taskId, { assignedToId: personId === null ? undefined : personId })
  }
} 