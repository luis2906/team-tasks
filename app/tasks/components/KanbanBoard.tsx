'use client'

import { useState, useCallback, useMemo } from 'react'
import { Task, TaskStatus } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from '@/components/ui/alert-dialog'
import PersonAssignment from './PersonAssignment'
import { KANBAN_COLUMNS, UI_CONSTANTS } from '@/lib/constants'
import { getTasksByStatus, formatTaskDate, getFirstName } from '@/lib/taskUtils'

interface KanbanBoardProps {
  tasks: Task[]
  onUpdateTaskStatus: (taskId: number, status: TaskStatus) => Promise<boolean>
  onDeleteTask: (taskId: number) => Promise<boolean>
  onAssignPerson: (taskId: number, personId: number | null) => Promise<boolean>
}

export default function KanbanBoard({ 
  tasks, 
  onUpdateTaskStatus, 
  onDeleteTask,
  onAssignPerson 
}: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [operationLoading, setOperationLoading] = useState<Record<number, boolean>>({})

  // Memoize task counts for each column
  const taskCounts = useMemo(() => {
    return KANBAN_COLUMNS.reduce((acc, column) => ({
      ...acc,
      [column.status]: getTasksByStatus(tasks, column.status).length
    }), {} as Record<TaskStatus, number>)
  }, [tasks])

  // Drag and drop handlers
  const handleDragStart = useCallback((e: React.DragEvent, task: Task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const handleDrop = useCallback(async (e: React.DragEvent, targetStatus: TaskStatus) => {
    e.preventDefault()
    if (draggedTask && draggedTask.status !== targetStatus) {
      await onUpdateTaskStatus(draggedTask.id, targetStatus)
    }
    setDraggedTask(null)
  }, [draggedTask, onUpdateTaskStatus])

  // Task operation handlers with loading states
  const handleStatusChange = useCallback(async (taskId: number, newStatus: TaskStatus) => {
    setOperationLoading(prev => ({ ...prev, [taskId]: true }))
    try {
      await onUpdateTaskStatus(taskId, newStatus)
    } finally {
      setOperationLoading(prev => ({ ...prev, [taskId]: false }))
    }
  }, [onUpdateTaskStatus])

  const handlePersonAssign = useCallback(async (taskId: number, personId: number | null) => {
    setOperationLoading(prev => ({ ...prev, [taskId]: true }))
    try {
      await onAssignPerson(taskId, personId)
    } finally {
      setOperationLoading(prev => ({ ...prev, [taskId]: false }))
    }
  }, [onAssignPerson])

  const handleDeleteTask = useCallback(async (taskId: number) => {
    setOperationLoading(prev => ({ ...prev, [taskId]: true }))
    try {
      await onDeleteTask(taskId)
    } finally {
      setOperationLoading(prev => ({ ...prev, [taskId]: false }))
    }
  }, [onDeleteTask])

  // Render task card
  const renderTaskCard = useCallback((task: Task) => {
    const isLoading = operationLoading[task.id]
    
    return (
      <Card
        key={task.id}
        className={`cursor-move hover:shadow-md ${UI_CONSTANTS.CARD_ANIMATION} bg-card border-border hover:border-accent-foreground/20 ${isLoading ? 'opacity-70' : ''}`}
        draggable={!isLoading}
        onDragStart={(e) => !isLoading && handleDragStart(e, task)}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-card-foreground">
            {task.title}
          </CardTitle>
          {task.assignedTo && (
            <div className="flex items-center gap-2 mt-2">
              <span className="text-lg">{task.assignedTo.avatar}</span>
              <span className="text-xs text-muted-foreground">
                {getFirstName(task.assignedTo.name)}
              </span>
            </div>
          )}
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-muted-foreground">
              Created: {formatTaskDate(task.createdAt)}
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            {/* Status change buttons */}
            <div className="flex gap-1 flex-wrap">
              {KANBAN_COLUMNS.map((column) => (
                column.status !== task.status && (
                  <Button
                    key={column.status}
                    variant="outline"
                    size="sm"
                    className={`${UI_CONSTANTS.BUTTON_SIZES.SMALL} border-border hover:bg-accent hover:text-accent-foreground`}
                    onClick={() => handleStatusChange(task.id, column.status)}
                    disabled={isLoading}
                  >
                    → {column.title}
                  </Button>
                )
              ))}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center justify-between mt-3 gap-2">
            <PersonAssignment
              currentAssignee={task.assignedTo}
              onAssign={(personId) => handlePersonAssign(task.id, personId)}
              disabled={isLoading}
            />
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`text-destructive hover:text-destructive hover:bg-destructive/10 ${UI_CONSTANTS.BUTTON_SIZES.SMALL} border-border`}
                  disabled={isLoading}
                >
                  ×
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-card border-border">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-card-foreground">
                    Delete Task
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-muted-foreground">
                    Are you sure you want to delete "{task.title}"? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={() => handleDeleteTask(task.id)}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    )
  }, [operationLoading, handleDragStart, handleStatusChange, handlePersonAssign, handleDeleteTask])

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${UI_CONSTANTS.KANBAN_HEIGHT}`}>
      {KANBAN_COLUMNS.map((column) => {
        const columnTasks = getTasksByStatus(tasks, column.status)
        
        return (
          <div
            key={column.status}
            className={`flex flex-col ${column.color} rounded-lg p-4 min-h-0 border`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg text-foreground">
                {column.title}
              </h3>
              <span className="bg-muted text-muted-foreground text-sm rounded-full px-2 py-1 min-w-[24px] text-center">
                {taskCounts[column.status]}
              </span>
            </div>
            
            <div className="flex-1 space-y-3 overflow-y-auto">
              {columnTasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">No tasks in {column.title.toLowerCase()}</p>
                </div>
              ) : (
                columnTasks.map(renderTaskCard)
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
} 