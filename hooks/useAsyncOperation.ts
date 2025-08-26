'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

/**
 * State for async operations
 */
export interface AsyncOperationState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

/**
 * Return type for async operation hook
 */
export interface UseAsyncOperationReturn<T> {
  state: AsyncOperationState<T>
  execute: (...args: any[]) => Promise<T | null>
  reset: () => void
  setData: (data: T | null) => void
  setError: (error: string | null) => void
}

/**
 * Generic hook for async operations
 * Eliminates duplication of loading/error state management
 * Follows Single Responsibility Principle
 */
export function useAsyncOperation<T>(
  operation: (...args: any[]) => Promise<T>,
  initialData: T | null = null
): UseAsyncOperationReturn<T> {
  const [state, setState] = useState<AsyncOperationState<T>>({
    data: initialData,
    loading: false,
    error: null,
  })

  // Use ref to store the latest operation function
  const operationRef = useRef(operation)

  // Update ref when operation changes
  useEffect(() => {
    operationRef.current = operation
  }, [operation])

  const execute = useCallback(
    async (...args: any[]): Promise<T | null> => {
      setState(prev => ({ ...prev, loading: true, error: null }))
      
      try {
        const result = await operationRef.current(...args)
        setState(prev => ({ ...prev, data: result, loading: false }))
        return result
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Operation failed'
        setState(prev => ({ ...prev, error: errorMessage, loading: false }))
        return null
      }
    },
    // No dependencies - uses ref to access latest operation
    []
  )

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
    })
  }, [initialData])

  const setData = useCallback((data: T | null) => {
    setState(prev => ({ ...prev, data }))
  }, [])

  const setError = useCallback((error: string | null) => {
    setState(prev => ({ ...prev, error }))
  }, [])

  return {
    state,
    execute,
    reset,
    setData,
    setError,
  }
}

/**
 * Hook for operations that manage arrays of data
 * Provides common array operations
 */
export function useAsyncArrayOperation<T>(
  fetchOperation: () => Promise<T[]>,
  initialData: T[] = []
) {
  const {
    state,
    execute,
    reset,
    setData,
    setError,
  } = useAsyncOperation(fetchOperation, initialData)

  const addItem = useCallback((item: T) => {
    setData([...(state.data || []), item])
  }, [state.data, setData])

  const updateItem = useCallback((predicate: (item: T) => boolean, updatedItem: T) => {
    if (!state.data) return
    
    const newData = state.data.map(item => 
      predicate(item) ? updatedItem : item
    )
    setData(newData)
  }, [state.data, setData])

  const removeItem = useCallback((predicate: (item: T) => boolean) => {
    if (!state.data) return
    
    const newData = state.data.filter(item => !predicate(item))
    setData(newData)
  }, [state.data, setData])

  return {
    state,
    execute,
    reset,
    setData,
    setError,
    addItem,
    updateItem,
    removeItem,
  }
} 