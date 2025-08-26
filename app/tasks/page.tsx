'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useTasks } from '@/hooks/useTasks'
import KanbanBoard from './components/KanbanBoard'
import CreateTaskForm from './components/CreateTaskForm'
import { TaskStatus, CreateTaskRequest } from '@/types'

export default function TasksPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTaskStatus,
    assignPerson,
    deleteTask,
    clearError,
    operationLoading,
  } = useTasks()

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  // Handle task creation with dialog close
  const handleCreateTask = useCallback(async (request: CreateTaskRequest) => {
    const result = await createTask(request)
    if (result) {
      setIsCreateDialogOpen(false)
    }
    return result
  }, [createTask])

  // Wrapper functions to convert new hook signatures to legacy boolean returns
  const handleUpdateTaskStatus = useCallback(async (taskId: number, status: TaskStatus): Promise<boolean> => {
    const result = await updateTaskStatus(taskId, status)
    return result !== null
  }, [updateTaskStatus])

  const handleAssignPerson = useCallback(async (taskId: number, personId: number | null): Promise<boolean> => {
    const result = await assignPerson(taskId, personId)
    return result !== null
  }, [assignPerson])

  // Handle error dismissal
  const handleDismissError = useCallback(() => {
    clearError()
  }, [clearError])

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-lg text-foreground">Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl bg-background min-h-screen">
      {/* Header */}
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-foreground">
            Team Tasks - Kanban Board
          </h1>
          <p className="text-muted-foreground">
            Manage your team's tasks with a visual kanban board
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="shadow-sm">
              + Add New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-card-foreground">
                Create New Task
              </DialogTitle>
            </DialogHeader>
            <CreateTaskForm onSubmit={handleCreateTask} />
          </DialogContent>
        </Dialog>
      </header>

      {/* Error Display */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded mb-6 flex items-center justify-between">
          <span>{error}</span>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleDismissError}
            className="text-destructive hover:text-destructive"
            aria-label="Dismiss error"
          >
            ×
          </Button>
        </div>
      )}

      {/* Kanban Board */}
      <main>
        <KanbanBoard 
          tasks={tasks}
          onUpdateTaskStatus={handleUpdateTaskStatus}
          onDeleteTask={deleteTask}
          onAssignPerson={handleAssignPerson}
        />
      </main>
    </div>
  )
} 