'use client'

import { useState, useCallback, useMemo } from 'react'
import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '@/types'
import { getTaskRepository } from '@/lib/repositories/repositoryFactory'
import { useAsyncArrayOperation } from './useAsyncOperation'

export interface UseTasksReturn {
  tasks: Task[]
  loading: boolean
  error: string | null
  fetchTasks: () => Promise<void>
  createTask: (request: CreateTaskRequest) => Promise<Task | null>
  updateTask: (id: number, request: UpdateTaskRequest) => Promise<Task | null>
  updateTaskStatus: (id: number, status: TaskStatus) => Promise<Task | null>
  assignPerson: (taskId: number, personId: number | null) => Promise<Task | null>
  deleteTask: (id: number) => Promise<boolean>
  clearError: () => void
  operationLoading: Record<string, boolean>
}

export function useTasks(): UseTasksReturn {
  const [operationLoading, setOperationLoading] = useState<Record<string, boolean>>({})

  // Memoize repository to prevent recreation on every render
  const taskRepository = useMemo(() => getTaskRepository(), [])

  // Use generic async array operation hook
  const {
    state: { data: tasks, loading, error },
    execute: fetchTasksOperation,
    setError,
    addItem,
    updateItem,
    removeItem,
  } = useAsyncArrayOperation<Task>(() => taskRepository.findAll(), [])

  // Helper to set operation loading state
  const setOperationLoadingState = useCallback((operation: string, isLoading: boolean) => {
    setOperationLoading(prev => ({ ...prev, [operation]: isLoading }))
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [setError])

  const fetchTasks = useCallback(async () => {
    await fetchTasksOperation()
  }, [fetchTasksOperation])

  const createTask = useCallback(async (request: CreateTaskRequest): Promise<Task | null> => {
    setOperationLoadingState('create', true)
    try {
      const newTask = await taskRepository.create(request)
      if (newTask) {
        addItem(newTask)
      }
      return newTask
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to create task')
      return null
    } finally {
      setOperationLoadingState('create', false)
    }
  }, [taskRepository, addItem, setError, setOperationLoadingState])

  const updateTask = useCallback(async (id: number, request: UpdateTaskRequest): Promise<Task | null> => {
    setOperationLoadingState(`update-${id}`, true)
    try {
      const updatedTask = await taskRepository.update(id, request)
      if (updatedTask) {
        updateItem(task => task.id === id, updatedTask)
      }
      return updatedTask
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to update task')
      return null
    } finally {
      setOperationLoadingState(`update-${id}`, false)
    }
  }, [taskRepository, updateItem, setError, setOperationLoadingState])

  const updateTaskStatus = useCallback(async (id: number, status: TaskStatus): Promise<Task | null> => {
    return updateTask(id, { status })
  }, [updateTask])

  const assignPerson = useCallback(async (taskId: number, personId: number | null): Promise<Task | null> => {
    return updateTask(taskId, { assignedToId: personId === null ? undefined : personId })
  }, [updateTask])

  const deleteTask = useCallback(async (id: number): Promise<boolean> => {
    setOperationLoadingState(`delete-${id}`, true)
    try {
      const success = await taskRepository.delete(id)
      if (success) {
        removeItem(task => task.id === id)
      }
      return success
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to delete task')
      return false
    } finally {
      setOperationLoadingState(`delete-${id}`, false)
    }
  }, [taskRepository, removeItem, setError, setOperationLoadingState])

  return {
    tasks: tasks || [],
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    assignPerson,
    deleteTask,
    clearError,
    operationLoading,
  }
} 