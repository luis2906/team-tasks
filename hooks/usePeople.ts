'use client'

import { useCallback, useMemo } from 'react'
import { Person } from '@/types'
import { getPeopleRepository } from '@/lib/repositories/repositoryFactory'
import { useAsyncArrayOperation } from './useAsyncOperation'

export interface UsePeopleReturn {
  people: Person[]
  loading: boolean
  error: string | null
  fetchPeople: () => Promise<void>
  clearError: () => void
}

export function usePeople(): UsePeopleReturn {
  // Memoize repository to prevent recreation on every render
  const peopleRepository = useMemo(() => getPeopleRepository(), [])

  // Use generic async array operation hook
  const {
    state: { data: people, loading, error },
    execute: fetchPeopleOperation,
    setError,
  } = useAsyncArrayOperation<Person>(() => peopleRepository.findAll(), [])

  const clearError = useCallback(() => {
    setError(null)
  }, [setError])

  const fetchPeople = useCallback(async () => {
    await fetchPeopleOperation()
  }, [fetchPeopleOperation])

  return {
    people: people || [],
    loading,
    error,
    fetchPeople,
    clearError,
  }
} 