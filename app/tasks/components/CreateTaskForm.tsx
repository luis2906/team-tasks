'use client'

import { useState, FormEvent, useCallback, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { TaskStatus, CreateTaskRequest } from '@/types'
import { DEFAULT_TASK_STATUS, TASK_STATUSES } from '@/lib/constants'
import { FormValidator, CommonValidators, ValidationResult } from '@/lib/validation/formValidation'

interface CreateTaskFormProps {
  onSubmit: (request: CreateTaskRequest) => Promise<any>
}

export default function CreateTaskForm({ onSubmit }: CreateTaskFormProps) {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState<TaskStatus>(DEFAULT_TASK_STATUS)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null)

  // Create form validator using Strategy pattern
  const formValidator = useMemo(() => {
    return new FormValidator()
      .addField('title', CommonValidators.taskTitle())
  }, [])

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault()
    
    const formData = { title: title.trim(), status }
    const validation = formValidator.validate(formData)
    
    setValidationResult(validation)
    
    if (!validation.isValid) {
      return
    }

    setIsSubmitting(true)
    
    try {
      const request: CreateTaskRequest = {
        title: formData.title,
        status: formData.status,
      }
      
      const result = await onSubmit(request)
      if (result) {
        // Reset form only on success
        setTitle('')
        setStatus(DEFAULT_TASK_STATUS)
        setValidationResult(null)
      }
    } catch (error) {
      setValidationResult({
        isValid: false,
        errors: { form: ['Failed to create task. Please try again.'] },
        firstError: 'Failed to create task. Please try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }, [title, status, onSubmit, formValidator])

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    // Clear validation errors when user starts typing
    if (validationResult && !validationResult.isValid) {
      setValidationResult(null)
    }
  }, [validationResult])

  const handleStatusChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(e.target.value as TaskStatus)
  }, [])

  const isFormValid = title.trim().length > 0 && !isSubmitting
  const titleError = validationResult?.errors.title?.[0]
  const formError = validationResult?.errors.form?.[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error Display */}
      {(titleError || formError) && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive px-3 py-2 rounded text-sm">
          {titleError || formError}
        </div>
      )}

      {/* Task Title Field */}
      <div>
        <label 
          htmlFor="task-title" 
          className="block text-sm font-medium text-foreground mb-2"
        >
          Task Title
        </label>
        <input
          type="text"
          id="task-title"
          value={title}
          onChange={handleTitleChange}
          placeholder="Enter task description..."
          className="w-full px-3 py-2 border border-border rounded-md shadow-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
          required
          maxLength={200}
          autoComplete="off"
        />
        {titleError && (
          <p className="text-xs text-destructive mt-1">
            {titleError}
          </p>
        )}
        {!titleError && title.length > 180 && (
          <p className="text-xs text-muted-foreground mt-1">
            {200 - title.length} characters remaining
          </p>
        )}
      </div>

      {/* Status Selection Field */}
      <div>
        <label 
          htmlFor="task-status" 
          className="block text-sm font-medium text-foreground mb-2"
        >
          Initial Status
        </label>
        <select
          id="task-status"
          value={status}
          onChange={handleStatusChange}
          className="w-full px-3 py-2 border border-border rounded-md shadow-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {Object.entries(TASK_STATUSES).map(([statusKey, statusConfig]) => (
            <option key={statusKey} value={statusKey}>
              {statusConfig.label}
            </option>
          ))}
        </select>
      </div>
      
      {/* Submit Button */}
      <Button
        type="submit"
        disabled={!isFormValid}
        className="w-full"
      >
        {isSubmitting ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            Creating...
          </div>
        ) : (
          'Create Task'
        )}
      </Button>
    </form>
  )
} 